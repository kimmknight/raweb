<script setup lang="ts">
  import {
    Button,
    ContentDialog,
    Field,
    FieldSet,
    IconButton,
    InfoBar,
    LockedPropertyIcon,
    ProgressRing,
    Select,
    TextBlock,
    TextBox,
    ToggleSwitch,
  } from '$components';
  import {
    EditFileTypeAssociationsDialog,
    ManagedResourceSecurityDialog,
    PickIconIndexDialog,
    RdpFilePropertiesDialog,
    retryWithSudo,
    showConfirm,
  } from '$dialogs';
  import { useCoreDataStore } from '$stores';
  import {
    buildManagedIconPath,
    flattenGroupedRdpProperties,
    generateRdpFileContents,
    guacdKeyboardLayoutLabel,
    guacdKeyboardLayouts,
    isValidMacAddress,
    loadServerKeyboardLayouts,
    normalizeMacAddress,
    normalizeRdpFileString,
    openHelpPopup,
    openInfoBarPopup,
    parseRdpFileText,
    pickImageFile,
    PreventableEvent,
    ResourceManagementSchemas,
    useObjectUrl,
  } from '$utils';
  import { ManagedResourceSource } from '$utils/schemas/ResourceManagementSchemas';
  import { useQuery } from '@tanstack/vue-query';
  import { useTranslation } from 'i18next-vue';
  import { storeToRefs } from 'pinia';
  import { computed, defineEmits, defineProps, ref, watch } from 'vue';
  import z from 'zod';
  import ManagedResourceFoldersDialog from './ManagedResourceFoldersDialog.vue';

  const { iisBase, capabilities, docsUrl, rdpSignableProperties } = useCoreDataStore();
  const { authUser } = storeToRefs(useCoreDataStore());
  const { t } = useTranslation();

  const { identifier, displayName } = defineProps<{
    identifier: string;
    displayName?: string;
  }>();

  const { isPending, isFetching, isError, data, error, refetch, dataUpdatedAt } = useQuery({
    queryKey: ['remote-app-registry', identifier],
    queryFn: async () => {
      return fetch(`${iisBase}api/management/resources/registered/${identifier}`, {
        headers: { 'Cache-Control': 'no-cache' },
      })
        .then(async (res) => {
          if (!res.ok) {
            await res.json().then((err) => {
              if (err && ('ExceptionMessage' in err || 'detail' in err)) {
                throw new Error(err.ExceptionMessage || err.detail);
              }
            });
            throw new Error(
              `Error fetching registered RemoteApp "${identifier}": ${res.status} ${res.statusText}`
            );
          }
          return res.json();
        })
        .then((data) => {
          if (data === null) {
            throw new Error(`Registered RemoteApp with key "${identifier}" not found.`);
          }
          return ResourceManagementSchemas.RegistryRemoteApp.App.parse(data);
        });
    },
    enabled: false, // do not fetch automatically
  });

  const emit = defineEmits<{
    (e: 'afterSave', event: PreventableEvent<{ next: () => void }>): void;
    (e: 'afterDelete', event: PreventableEvent<{ next: () => void }>): void;
    (e: 'onClose'): void;
  }>();

  // create a local copy of the data for editing
  const formData = ref<
    | (Omit<z.infer<typeof ResourceManagementSchemas.RegistryRemoteApp.App>, 'iconIndex'> & {
        iconIndex: string;
      })
    | null
  >(null);
  watch(
    [data, dataUpdatedAt],
    ([$data]) => {
      if ($data) {
        formData.value = JSON.parse(JSON.stringify($data));

        // convert iconIndex to string for TextBox
        if (formData.value) {
          formData.value.iconIndex = String($data.iconIndex);
        }
      }
    },
    { immediate: true }
  );

  const isRemoteApp = computed(() => {
    return !!data.value?.remoteAppProperties;
  });

  const isManagedFileResource = computed(() => {
    return data.value?.source === ManagedResourceSource.File;
  });

  /**
   * Whether the managed resource's RDP file has a signature. The RDP properties covered by signing
   * (see `rdpSignableProperties`) cannot be changed while this is true because that would invalidate it.
   */
  const isSignedRdpFile = computed(() => {
    return isManagedFileResource.value && /^signature:s:/im.test(formData.value?.rdpFileString ?? '');
  });

  /**
   * Returns whether an RDP property (e.g., `remoteapplicationprogram:s`)
   * is locked because the RDP file is signed.
   */
  function isFieldLocked(key: string) {
    return (
      isSignedRdpFile.value &&
      // if we do not have a list of signable properties, assume all properties are signable and lock them
      (!rdpSignableProperties || rdpSignableProperties.includes(key))
    );
  }

  /**
   * Whether at least one of the full address and server port properties is locked because the RDP file is signed.
   */
  const isExternalAddressLocked = computed(() => {
    return isFieldLocked('full address:s') || isFieldLocked('server port:i');
  });

  /** Removes the signature from the RDP file after prompting for confirmation. */
  function removeSignature() {
    showConfirm(
      t('resource.props.lockedInfoBar.removeSignatureConfirm.title'),
      t('resource.props.lockedInfoBar.removeSignatureConfirm.message'),
      t('dialog.yes'),
      t('dialog.cancel'),
      { closeOnBackdropClick: true, emphasizeCancelButton: true }
    )
      .then((done) => {
        if (formData.value?.rdpFileString) {
          formData.value.rdpFileString = formData.value.rdpFileString
            .split(/\r?\n/)
            .filter((line) => !/^(signscope|signature):s:/i.test(line))
            .join('\r\n');
        }
        done();
      })
      .catch(() => {}); // user cancelled
  }

  const isCentrallyPublishedResource = computed(() => {
    return (
      data.value?.source === ManagedResourceSource.CentralPublishedResourcesApp ||
      data.value?.source === ManagedResourceSource.CentralPublishedResourcesDesktop
    );
  });

  const detectedServerLayout = ref<{ layout: string } | null>(null);
  const isLoadingServerKeyboardLayouts = ref(true);
  loadServerKeyboardLayouts(iisBase)
    .then((result) => {
      detectedServerLayout.value = result;
    })
    .catch(() => {})
    .finally(() => {
      isLoadingServerKeyboardLayouts.value = false;
    });

  const externalAddress = computed({
    get() {
      if (!isManagedFileResource.value || !formData.value?.rdpFileString) {
        return '';
      }

      const address = formData.value.rdpFileString.match(/full address:s:(.+)/)?.[1];
      if (!address) {
        return '';
      }

      const addressContainsPort = address?.includes(':');
      if (addressContainsPort) {
        return address;
      }

      const port = formData.value.rdpFileString.match(/server port:i:(\d+)/)?.[1];
      if (port) {
        return `${address}:${port}`;
      }
      return address;
    },
    set(value: string) {
      if (!formData.value) {
        return;
      }

      const parsedRdpFile = parseRdpFileText(formData.value.rdpFileString || '');
      const { raw: _, ...groupedRdpFile } = parsedRdpFile;
      groupedRdpFile.connection['full address:s'] = undefined;
      groupedRdpFile.connection['server port:i'] = undefined;

      if (value) {
        console.log(`Setting external address to ${value}`);
        groupedRdpFile.connection['full address:s'] = value;

        const lastColonIndex = value.lastIndexOf(':');
        const port = lastColonIndex !== -1 ? value.slice(lastColonIndex + 1) : '';
        const isPortNumeric = /^\d+$/.test(port);
        if (isPortNumeric) {
          groupedRdpFile.connection['server port:i'] = parseInt(port);
        }
      }

      const flattenedProperties = flattenGroupedRdpProperties(groupedRdpFile);
      formData.value.rdpFileString = generateRdpFileContents(flattenedProperties);
    },
  });

  /**
   * Whether the MAC address currently entered can be saved. The field is optional,
   * so an empty value is valid and clears the stored address.
   */
  const macAddressIsValid = computed(() => isValidMacAddress(formData.value?.macAddress));

  /**
   * Rewrites the entered MAC address into the canonical form once the user is
   * done typing, so that they see the value exactly as it will be stored.
   */
  function normalizeMacAddressInput() {
    if (!formData.value || !macAddressIsValid.value) {
      return;
    }

    formData.value.macAddress = normalizeMacAddress(formData.value.macAddress) || undefined;
  }

  const wakeOnLanHelpHref = `${docsUrl}/publish-resources/#wake-on-lan`;

  /**
   * Determines which fields have been modified in the form data compared to the original data.
   */
  async function getModifiedFields() {
    const updatedFields: Partial<
      z.infer<typeof ResourceManagementSchemas.RegistryRemoteApp.App> & {
        managedIconLightBase64?: string;
        managedIconDarkBase64?: string;
        managedFileTypeIconsBase64?: Record<string, string>;
      }
    > = {};

    for (const key in formData.value) {
      // special case: convert back to number
      if (key === 'iconIndex') {
        if (Number(formData.value.iconIndex) !== data.value?.iconIndex) {
          updatedFields.iconIndex = Number(formData.value.iconIndex);
        }
        continue;
      }

      // special case: strip out empty values and normalize order
      if (key === 'rdpFileString') {
        const original = normalizeRdpFileString(data.value?.rdpFileString);
        const modified = normalizeRdpFileString(formData.value.rdpFileString);
        if (original !== modified) {
          updatedFields.rdpFileString = modified;
        }
        continue;
      }

      // special case: send the canonical form so that equivalent spellings
      // (e.g. 00-1A-2B-3C-4D-5E) are not treated as a change
      if (key === 'macAddress') {
        const original = normalizeMacAddress(data.value?.macAddress) ?? '';
        const modified = normalizeMacAddress(formData.value.macAddress);
        if (modified !== null && original !== modified) {
          updatedFields.macAddress = modified;
        }
        continue;
      }

      // ignore hasLightIcon and hasDarkIcon; they are read-only indicators from the API
      if (key === 'hasLightIcon' || key === 'hasDarkIcon') {
        continue;
      }

      if (
        JSON.stringify(formData.value[key as keyof typeof formData.value]) !==
        JSON.stringify(data.value?.[key as keyof typeof data.value])
      ) {
        updatedFields[key as keyof typeof updatedFields] = formData.value[
          key as keyof typeof formData.value
        ] as any;
      }
    }

    // check for uploaded icons
    if (uploadedLightIconBlob.value) {
      const pngBase64 = await uploadedLightIconBlob.value
        .arrayBuffer()
        .then((buffer) => new Uint8Array(buffer))
        .then((bytes) => bytes.toBase64?.());

      // '' indicates reset to default, but the reset is unnecessary if there is no existing icon
      const noChangeRequired = pngBase64 === '' && !data.value?.hasLightIcon;

      if (!noChangeRequired) {
        updatedFields.managedIconLightBase64 = pngBase64;
      }
    }
    if (uploadedDarkIconBlob.value) {
      const pngBase64 = await uploadedDarkIconBlob.value
        .arrayBuffer()
        .then((buffer) => new Uint8Array(buffer))
        .then((bytes) => bytes.toBase64?.());

      // '' indicates reset to default, but the reset is unnecessary if there is no existing icon
      const noChangeRequired = pngBase64 === '' && !data.value?.hasDarkIcon;

      if (!noChangeRequired) {
        updatedFields.managedIconDarkBase64 = pngBase64;
      }
    }

    // check for file type icons
    const fileTypeIconEntries = Object.entries(pendingFileTypeIcons.value);
    if (isManagedFileResource.value && fileTypeIconEntries.length > 0) {
      updatedFields.managedFileTypeIconsBase64 = Object.fromEntries(
        await Promise.all(
          fileTypeIconEntries.map(async ([extension, blob]) => {
            const bytes = new Uint8Array(await blob.arrayBuffer());
            // coalesce undefined or null to empty string so that the icon is deleted on the server
            return [extension, bytes.toBase64?.() ?? ''] as const;
          })
        )
      );
    }

    return updatedFields;
  }

  const saving = ref(false);
  const saveError = ref<Error | null>(null);
  async function attemptSave(close: () => void, depth = 0) {
    if (!formData.value) {
      return;
    }

    // guard the keyboard shortcut paths as well as the OK button
    if (!macAddressIsValid.value) {
      saveError.value = new Error(t('registryApps.properties.macAddressInvalid'));
      return;
    }

    saving.value = true;

    // determine which fields have changed
    const updatedFields = await getModifiedFields();

    // nothing to update
    if (Object.keys(updatedFields).length === 0) {
      saving.value = false;
      close();
      return;
    }

    // send the updated fields to the server
    await fetch(`${iisBase}api/management/resources/registered/${identifier}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(updatedFields),
    })
      .then(async (res) => {
        if (res.status === 403) {
          await retryWithSudo(
            () => attemptSave(close, depth + 1),
            {
              displayName: authUser.value.fullName,
              domain: authUser.value.domain,
              username: authUser.value.username,
            },
            depth
          ).catch(() => {
            throw new Error(t('security.sudoRequired'));
          });
          throw 'suppress-error';
        }

        if (!res.ok) {
          const errorJson = await res.json().catch((e) => '(no json body)');
          if (errorJson && typeof errorJson === 'object' && Array.isArray(errorJson.signedProperties)) {
            // the server lists the RDP properties by prefix (e.g., remoteapplicationprogram:s:)
            const propertyNames = (errorJson.signedProperties as string[]).map((prefix) =>
              t(`resource.props.properties.${prefix.replace(/:$/, '').replace(':', '__')}.label`)
            );
            throw new Error(
              t('registryApps.manager.appProperties.signedPropertiesError', {
                properties: propertyNames.join(', '),
              })
            );
          } else if (
            errorJson &&
            typeof errorJson === 'object' &&
            ('Message' in errorJson || 'ExceptionMessage' in errorJson || 'detail' in errorJson)
          ) {
            throw new Error(errorJson.ExceptionMessage || errorJson.Message || errorJson.detail);
          } else {
            throw new Error(
              `Error updating registered RemoteApp ${identifier}: ${res.status} ${
                res.statusText
              } ${JSON.stringify(errorJson)}`
            );
          }
        }

        return res.json();
      })
      .then(() => {
        const next = () => {
          // reset the working copy
          formData.value = null;
          saveError.value = null;
          uploadedLightIconBlob.value = null;
          uploadedDarkIconBlob.value = null;
          pendingFileTypeIcons.value = {};

          saving.value = false;
          close();
        };

        // emit save event and close dialog
        const afterSaveEvent = new PreventableEvent({ next });
        emit('afterSave', afterSaveEvent);
        if (!afterSaveEvent.defaultPrevented) {
          next();
        }
      })
      .catch((err) => {
        saving.value = false;

        if (err === 'suppress-error') {
          return;
        }

        if (err instanceof Error) {
          saveError.value = err;
        } else {
          saveError.value = new Error('An unknown error occurred while saving.');
        }
        console.error(err);
      });
  }

  function attemptDelete(close: () => void) {
    showConfirm(
      t('registryApps.manager.remove.title', {
        app_name: (displayName || data.value?.name || identifier) + (isManagedFileResource ? 'ᵠ' : ''),
      }),
      t('registryApps.manager.remove.message'),
      'Yes',
      'No'
    ).then(async (done) => {
      async function internal_attemptDelete(depth = 0) {
        await fetch(`${iisBase}api/management/resources/registered/${identifier}`, {
          method: 'DELETE',
        }).then(async (res) => {
          if (res.ok) {
            const next = () => {
              close();
              done();
            };
            const afterDeleteEvent = new PreventableEvent({ next });
            emit('afterDelete', afterDeleteEvent);
            if (!afterDeleteEvent.defaultPrevented) {
              return next();
            }
          } else if (res.status === 403) {
            await retryWithSudo(
              () => internal_attemptDelete(depth + 1),
              {
                displayName: authUser.value.fullName,
                domain: authUser.value.domain,
                username: authUser.value.username,
              },
              depth
            ).catch(() => {
              done(new Error(t('security.sudoRequired')));
            });
          } else {
            const errorJson = await res.json().catch((e) => '(no json body)');
            if (
              errorJson &&
              typeof errorJson === 'object' &&
              ('Message' in errorJson || 'ExceptionMessage' in errorJson || 'detail' in errorJson)
            ) {
              done(new Error(errorJson.ExceptionMessage || errorJson.Message || errorJson.detail));
            } else {
              done(
                new Error(
                  `Error deleting registered RemoteApp ${identifier}: ${res.status} ${
                    res.statusText
                  } ${JSON.stringify(errorJson)}`
                )
              );
            }
          }
        });
      }

      await internal_attemptDelete();
    });
  }

  function iconPath(theme: 'light' | 'dark', useDefault: true): string;
  function iconPath(theme?: 'light' | 'dark', useDefault?: boolean): string | null;
  function iconPath(theme: 'light' | 'dark' = 'light', useDefault = false): string | null {
    if (!data.value || !formData.value) {
      return '';
    }

    // if we want the default icon, get it from the server by passing an empty icon path
    if (useDefault) {
      return `${iisBase}${buildManagedIconPath(
        { iconPath: '', iconIndex: 0, isRemoteApp: isRemoteApp.value, isManagedFileResource: false },
        dataUpdatedAt.value,
        theme
      )}`;
    }

    // if no icon is set for the theme, return null
    if (isManagedFileResource.value) {
      if (theme === 'light' && !formData.value.hasLightIcon) {
        return null;
      }
      if (theme === 'dark' && !formData.value.hasDarkIcon) {
        return null;
      }
    }

    // if an icon was uploaded for the theme, prefer the uploaded version over the possiblly existing one on the server
    if (
      isManagedFileResource.value &&
      theme === 'light' &&
      formData.value.hasLightIcon &&
      uploadedLightIconBlob.value
    ) {
      return uploadedLightIconUrl.value || null;
    }
    if (
      isManagedFileResource.value &&
      theme === 'dark' &&
      formData.value.hasDarkIcon &&
      uploadedDarkIconBlob.value
    ) {
      return uploadedDarkIconUrl.value || null;
    }

    // otherwise, use the icon on the server
    return `${iisBase}${buildManagedIconPath(
      isManagedFileResource.value
        ? {
            identifier: data.value.identifier,
            isRemoteApp: isRemoteApp.value,
            isManagedFileResource: true,
          }
        : {
            iconPath: formData.value?.iconPath,
            iconIndex: formData.value.iconIndex,
            isRemoteApp: isRemoteApp.value,
            isManagedFileResource: false,
          },
      dataUpdatedAt.value,
      theme
    )}`;
  }

  const browserSupportsImageUpload = 'toBase64' in Uint8Array.prototype;
  const uploadedLightIconBlob = ref<Blob | null>(null);
  const uploadedDarkIconBlob = ref<Blob | null>(null);
  const pendingFileTypeIcons = ref<Record<string, Blob>>({});
  const uploadedLightIconUrl = useObjectUrl(uploadedLightIconBlob);
  const uploadedDarkIconUrl = useObjectUrl(uploadedDarkIconBlob);
  const processingLightIcon = ref(false);
  const processingDarkIcon = ref(false);
  function resetLightIconToDefault() {
    uploadedLightIconBlob.value = new Blob([''], { type: 'image/jpeg' });
    if (formData.value) {
      formData.value.hasLightIcon = false;
    }
  }
  function resetDarkIconToDefault() {
    uploadedDarkIconBlob.value = new Blob([''], { type: 'image/jpeg' });
    if (formData.value) {
      formData.value.hasDarkIcon = false;
    }
  }

  const connectionsDisabledErrorHelpHref = `${docsUrl}/security/error-5017/`;
</script>

<template>
  <ContentDialog
    @open="() => refetch()"
    @close="
      async (event) => {
        event.preventDefault();

        // ensure user wants to close if there are unsaved changes
        const modified = await getModifiedFields();
        if (Object.keys(modified).length > 0) {
          await showConfirm(
            t('closeDialogWithUnsavedChangesGuard.title'),
            t('closeDialogWithUnsavedChangesGuard.message'),
            'Yes',
            'No'
          )
            .then((closeConfirmDialog) => {
              // user accepted closing
              event.detail.close();

              closeConfirmDialog();

              emit('onClose');

              // discard the working copy
              formData = null;
              saveError = null;
              uploadedLightIconBlob = null;
              uploadedDarkIconBlob = null;
              pendingFileTypeIcons = {};
            })
            .catch(() => {}); // user cancelled closing
        } else {
          event.detail.close();

          // discard the working copy
          formData = null;
          saveError = null;
          uploadedLightIconBlob = null;
          uploadedDarkIconBlob = null;
          pendingFileTypeIcons = {};
        }
      }
    "
    @save-keyboard-shortcut="(close) => attemptSave(close)"
    :close-on-backdrop-click="false"
    :title="
      (displayName || data?.name) +
      (isManagedFileResource ? 'ᵠ ' : ' ') +
      t('registryApps.manager.appProperties.title')
    "
    size="max"
    max-height="760px"
    fill-height
    :updating="isFetching"
    :loading="isPending || !formData"
    :error="isError && error !== null ? error : false"
  >
    <template #opener="{ close, open, popoverId }">
      <slot name="default" :close="close" :open="open" :popover-id="popoverId" />
    </template>

    <template #default="{ close, popoverId }">
      <InfoBar
        v-if="saveError"
        severity="critical"
        :title="t('registryApps.manager.appProperties.saveError')"
        style="margin-bottom: 12px; position: sticky; top: 0; z-index: 99"
      >
        <TextBlock>{{ saveError.message }}</TextBlock>
      </InfoBar>

      <div
        v-if="formData"
        @keydown="
          (event) => {
            if (!event.target) {
              return;
            }

            const closestDialog = (event.target as HTMLElement)?.closest?.('dialog');
            if (!closestDialog) {
              return;
            }

            if (event.key === 'Enter' && !event.shiftKey && closestDialog.id === popoverId) {
              // if it is a button or link, we do not want to trigger save
              // because the button/link likely is for opening a child dialog
              const isButtonOrLink =
                (event.target as HTMLElement).tagName === 'BUTTON' ||
                (event.target as HTMLElement).tagName === 'A';
              if (isButtonOrLink) {
                return;
              }

              event.preventDefault();
              attemptSave(close);
            }
          }
        "
      >
        <!-- Desktop name and address -->
        <FieldSet v-if="!isRemoteApp">
          <template #legend>
            <TextBlock flex variant="bodyLarge">
              {{ t('registryApps.manager.appProperties.sections.desktop') }}
            </TextBlock>
          </template>
          <InfoBar
            v-if="isExternalAddressLocked"
            severity="caution"
            :title="t('resource.props.lockedInfoBar.title')"
          >
            <TextBlock>{{ t('resource.props.lockedInfoBar.message') }}</TextBlock>
            <br />
            <Button
              variant="hyperlink"
              style="margin-left: -11px; margin-bottom: -6px"
              @click="removeSignature"
            >
              {{ t('resource.props.lockedInfoBar.removeSignature') }}
            </Button>
          </InfoBar>
          <Field>
            <TextBlock>{{ t('registryApps.properties.displayName') }}</TextBlock>
            <TextBox v-model:value="formData.name"></TextBox>
          </Field>
          <Field v-if="isManagedFileResource">
            <TextBlock flex>
              {{ t('registryApps.properties.externalAddress') }}
              <LockedPropertyIcon v-if="isExternalAddressLocked" />
            </TextBlock>
            <TextBox v-model:value="externalAddress" :disabled="isExternalAddressLocked"></TextBox>
          </Field>
          <Field v-if="isManagedFileResource">
            <TextBlock>{{ t('registryApps.properties.macAddress') }}</TextBlock>
            <TextBox
              v-model:value="formData.macAddress"
              placeholder="00:1a:2b:3c:4d:5e"
              @blur="normalizeMacAddressInput"
            ></TextBox>
            <TextBlock variant="caption" class="field-hint" :class="{ invalid: !macAddressIsValid }">
              <template v-if="macAddressIsValid">
                {{ t('registryApps.properties.macAddressHint') }}
                <a
                  :href="wakeOnLanHelpHref"
                  @click.prevent="openHelpPopup(wakeOnLanHelpHref)"
                  target="_blank"
                  >{{ t('dialog.help') }}</a
                >
              </template>
              <template v-else>{{ t('registryApps.properties.macAddressInvalid') }}</template>
            </TextBlock>
          </Field>
        </FieldSet>

        <!-- RemoteApp name, paths, and address -->
        <FieldSet v-if="isRemoteApp && formData.remoteAppProperties">
          <template #legend>
            <TextBlock flex variant="bodyLarge">{{
              t('registryApps.manager.appProperties.sections.application')
            }}</TextBlock>
          </template>
          <InfoBar
            v-if="isSignedRdpFile"
            severity="caution"
            :title="t('resource.props.lockedInfoBar.title')"
            style="margin-bottom: 16px"
          >
            <TextBlock>{{ t('resource.props.lockedInfoBar.message') }}</TextBlock>
            <br />
            <Button
              variant="hyperlink"
              style="margin-left: -11px; margin-bottom: -6px"
              @click="removeSignature"
            >
              {{ t('resource.props.lockedInfoBar.removeSignature') }}
            </Button>
          </InfoBar>
          <Field>
            <TextBlock flex>
              {{ t('registryApps.properties.displayName') }}
              <LockedPropertyIcon v-if="isFieldLocked('remoteapplicationname:s')" />
            </TextBlock>
            <TextBox
              v-model:value="formData.name"
              :disabled="isFieldLocked('remoteapplicationname:s')"
            ></TextBox>
          </Field>
          <Field>
            <TextBlock flex>
              {{ t('registryApps.properties.appPath') }}
              <LockedPropertyIcon v-if="isFieldLocked('remoteapplicationprogram:s')" />
            </TextBlock>
            <TextBox
              v-model:value="formData.remoteAppProperties.applicationPath"
              :disabled="isFieldLocked('remoteapplicationprogram:s')"
            ></TextBox>
          </Field>
          <Field>
            <TextBlock flex>
              {{ t('registryApps.properties.cmdLineArgs') }}
              <LockedPropertyIcon v-if="isFieldLocked('remoteapplicationcmdline:s')" />
            </TextBlock>
            <TextBox
              v-model:value="formData.remoteAppProperties.commandLine"
              :disabled="isFieldLocked('remoteapplicationcmdline:s')"
            ></TextBox>
          </Field>
          <Field v-if="externalAddress">
            <TextBlock flex>
              {{ t('registryApps.properties.externalAddress') }}
              <LockedPropertyIcon v-if="isExternalAddressLocked" />
            </TextBlock>
            <TextBox v-model:value="externalAddress" :disabled="isExternalAddressLocked"></TextBox>
          </Field>
          <Field v-if="isManagedFileResource">
            <TextBlock>{{ t('registryApps.properties.macAddress') }}</TextBlock>
            <TextBox
              v-model:value="formData.macAddress"
              placeholder="00:1a:2b:3c:4d:5e"
              @blur="normalizeMacAddressInput"
            ></TextBox>
            <TextBlock variant="caption" class="field-hint" :class="{ invalid: !macAddressIsValid }">
              <template v-if="macAddressIsValid">
                {{ t('registryApps.properties.macAddressHint') }}
                <a
                  :href="wakeOnLanHelpHref"
                  @click.prevent="openHelpPopup(wakeOnLanHelpHref)"
                  target="_blank"
                  >{{ t('dialog.help') }}</a
                >
              </template>
              <template v-else>{{ t('registryApps.properties.macAddressInvalid') }}</template>
            </TextBlock>
          </Field>
        </FieldSet>

        <!-- registry RemoteApp icons -->
        <FieldSet v-if="isRemoteApp && !isManagedFileResource">
          <template #legend>
            <TextBlock flex variant="bodyLarge">{{
              t('registryApps.manager.appProperties.sections.icon')
            }}</TextBlock>
          </template>
          <Field>
            <TextBlock>{{ t('registryApps.properties.iconPath') }}</TextBlock>
            <div class="split">
              <TextBox v-model:value="formData.iconPath"></TextBox>
              <img :src="iconPath() || iconPath('light', true)" alt="" width="24" height="24" />
            </div>
          </Field>
          <Field>
            <TextBlock>{{ t('registryApps.properties.iconIndex') }}</TextBlock>
            <div class="split">
              <TextBox v-model:value="formData.iconIndex"></TextBox>
              <PickIconIndexDialog
                :icon-path="formData.iconPath ?? ''"
                :current-index="parseInt(formData.iconIndex)"
                @index-selected="
                  (newIndex, newPath) => {
                    if (formData) {
                      formData.iconIndex = newIndex.toString();
                      if (newPath && formData.iconPath !== newPath) {
                        formData.iconPath = newPath;
                      }
                    }
                  }
                "
                #default="{ open }"
              >
                <Button :disabled="!formData.iconPath" type="button" @click="open">
                  <template #icon>
                    <svg viewBox="0 0 24 24">
                      <path
                        d="M21 6.25A3.25 3.25 0 0 0 17.75 3H6.25A3.25 3.25 0 0 0 3 6.25v4.507a5.495 5.495 0 0 1 1.5-.882V6.25c0-.966.784-1.75 1.75-1.75h11.5c.966 0 1.75.784 1.75 1.75v11.5c0 .209-.037.409-.104.595l-5.822-5.702-.128-.116a2.251 2.251 0 0 0-2.243-.38c.259.425.461.889.598 1.38a.75.75 0 0 1 .724.188L18.33 19.4a1.746 1.746 0 0 1-.581.099h-4.775l.512.513c.278.277.443.626.495.987h3.768A3.25 3.25 0 0 0 21 17.75V6.25Z"
                        fill="currentColor"
                      />
                      <path
                        d="M17.504 8.752a2.252 2.252 0 1 0-4.504 0 2.252 2.252 0 0 0 4.504 0Zm-3.004 0a.752.752 0 1 1 1.504 0 .752.752 0 0 1-1.504 0ZM9.95 17.89a4.5 4.5 0 1 0-1.145.976l2.915 2.914a.75.75 0 1 0 1.06-1.06l-2.83-2.83ZM6.5 18a3 3 0 1 1 0-6 3 3 0 0 1 0 6Z"
                        fill="currentColor"
                      />
                    </svg>
                  </template>
                  {{ t('registryApps.manager.appProperties.selectIcon') }}
                </Button>
              </PickIconIndexDialog>
            </div>
          </Field>
        </FieldSet>

        <!-- managed file app icons -->
        <FieldSet v-if="isManagedFileResource">
          <template #legend>
            <TextBlock flex variant="bodyLarge" v-if="isRemoteApp">
              {{ t('registryApps.manager.appProperties.sections.icon') }}
            </TextBlock>
            <TextBlock flex variant="bodyLarge" v-else>
              {{ t('registryApps.manager.appProperties.sections.wallpaper') }}
            </TextBlock>
          </template>

          <div class="split">
            <Field no-label-focus class="group">
              <TextBlock flex variant="body">
                {{ t('registryApps.properties.managedIcon.light') }}
              </TextBlock>
              <div class="stack">
                <img
                  :src="uploadedLightIconUrl || iconPath('light') || iconPath('light', true)"
                  alt=""
                  height="36"
                  :style="`
                    height: ${isRemoteApp ? 36 : 140}px;
                    width: ${isRemoteApp ? 36 : 224}px;
                    object-fit: ${isRemoteApp ? 'contain' : 'cover'};
                    border-radius: ${isRemoteApp ? 0 : 'var(--wui-control-corner-radius)'};
                  `"
                  @error="
                    (event) => {
                      (event.target as HTMLImageElement).src = iconPath('light', true);
                    }
                  "
                />
                <IconButton class="dismiss" @click="resetLightIconToDefault" v-if="formData.hasLightIcon">
                  <svg viewBox="0 0 24 24">
                    <path
                      d="m4.397 4.554.073-.084a.75.75 0 0 1 .976-.073l.084.073L12 10.939l6.47-6.47a.75.75 0 1 1 1.06 1.061L13.061 12l6.47 6.47a.75.75 0 0 1 .072.976l-.073.084a.75.75 0 0 1-.976.073l-.084-.073L12 13.061l-6.47 6.47a.75.75 0 0 1-1.06-1.061L10.939 12l-6.47-6.47a.75.75 0 0 1-.072-.976l.073-.084-.073.084Z"
                      fill="currentColor"
                    ></path>
                  </svg>
                </IconButton>
                <Button
                  :loading="processingLightIcon"
                  :disabled="!browserSupportsImageUpload"
                  @click="
                    () => {
                      processingLightIcon = true;
                      pickImageFile()
                        .then((blob) => {
                          uploadedLightIconBlob = blob;
                          if (formData) formData.hasLightIcon = true;
                        })
                        .finally(() => {
                          processingLightIcon = false;
                        });
                    }
                  "
                >
                  {{
                    isRemoteApp
                      ? t('registryApps.manager.appProperties.selectIcon')
                      : t('registryApps.manager.appProperties.selectWallpaper')
                  }}
                </Button>
              </div>
            </Field>

            <Field no-label-focus class="group">
              <TextBlock flex variant="body">
                {{ t('registryApps.properties.managedIcon.dark') }}
              </TextBlock>
              <div class="stack">
                <img
                  :key="formData.hasLightIcon?.toString()"
                  :src="uploadedDarkIconUrl || iconPath('dark') || iconPath('light') || iconPath('dark', true)"
                  alt=""
                  height="36"
                  :style="`
                    height: ${isRemoteApp ? 36 : 140}px;
                    width: ${isRemoteApp ? 36 : 224}px;
                    object-fit: ${isRemoteApp ? 'contain' : 'cover'};
                    border-radius: ${isRemoteApp ? 0 : 'var(--wui-control-corner-radius)'};
                  `"
                  @error="
                    (event) => {
                      (event.target as HTMLImageElement).src =
                        iconPath('dark') || iconPath('light') || iconPath('dark', true);
                    }
                  "
                />
                <IconButton class="dismiss" @click="resetDarkIconToDefault" v-if="formData.hasDarkIcon">
                  <svg viewBox="0 0 24 24">
                    <path
                      d="m4.397 4.554.073-.084a.75.75 0 0 1 .976-.073l.084.073L12 10.939l6.47-6.47a.75.75 0 1 1 1.06 1.061L13.061 12l6.47 6.47a.75.75 0 0 1 .072.976l-.073.084a.75.75 0 0 1-.976.073l-.084-.073L12 13.061l-6.47 6.47a.75.75 0 0 1-1.06-1.061L10.939 12l-6.47-6.47a.75.75 0 0 1-.072-.976l.073-.084-.073.084Z"
                      fill="currentColor"
                    ></path>
                  </svg>
                </IconButton>
                <Button
                  :loading="processingDarkIcon"
                  :disabled="!browserSupportsImageUpload"
                  @click="
                    () => {
                      processingDarkIcon = true;
                      pickImageFile()
                        .then((blob) => {
                          uploadedDarkIconBlob = blob;
                          if (formData) formData.hasDarkIcon = true;
                        })
                        .finally(() => {
                          processingDarkIcon = false;
                        });
                    }
                  "
                >
                  {{
                    isRemoteApp
                      ? t('registryApps.manager.appProperties.selectIcon')
                      : t('registryApps.manager.appProperties.selectWallpaper')
                  }}
                </Button>
              </div>
            </Field>
          </div>
        </FieldSet>

        <!-- advanced properties -->
        <FieldSet>
          <template #legend>
            <TextBlock flex variant="bodyLarge">
              {{ t('registryApps.manager.appProperties.sections.advanced') }}
            </TextBlock>
          </template>
          <Field>
            <TextBlock flex>{{ t('registryApps.properties.includeInWorkspace') }}</TextBlock>
            <InfoBar
              severity="caution"
              v-if="!capabilities.supportsTerminalServerConnections && !isManagedFileResource"
              :title="t('tsError517.title')"
            >
              {{ t('tsError517.message') }}
              <br />
              <Button
                variant="hyperlink"
                :href="connectionsDisabledErrorHelpHref"
                style="margin-left: -11px; margin-bottom: -6px"
                target="_blank"
                @click.prevent="openInfoBarPopup(connectionsDisabledErrorHelpHref, 'help')"
              >
                {{ t('tsError517.action') }}
              </Button>
            </InfoBar>
            <ToggleSwitch
              v-if="!capabilities.supportsTerminalServerConnections && !isManagedFileResource"
              :model-value="false"
              disabled
            >
              {{ t('policies.state.disabled') }}
            </ToggleSwitch>
            <ToggleSwitch v-else v-model="formData.includeInWorkspace">
              {{ formData.includeInWorkspace ? t('policies.state.enabled') : t('policies.state.disabled') }}
            </ToggleSwitch>
          </Field>
          <Field>
            <TextBlock>{{ t('registryApps.properties.serverLayout') }}</TextBlock>
            <ProgressRing v-if="isLoadingServerKeyboardLayouts" :size="20" />
            <Select v-else-if="isManagedFileResource" v-model="formData.serverLayout">
              <option value="">{{ t('resource.props.defaultPropertyValue') }}</option>
              <option v-for="{ value, label } in guacdKeyboardLayouts" :key="value" :value>{{ label }}</option>
            </Select>
            <p class="current" v-else>
              {{
                t('registryApps.properties.serverLayoutAutoDetected', {
                  value: guacdKeyboardLayoutLabel(detectedServerLayout?.layout),
                })
              }}
            </p>
          </Field>
          <Field no-label-focus v-if="isCentrallyPublishedResource || isManagedFileResource">
            <TextBlock flex>{{ t('registryApps.properties.virtualFolders') }}</TextBlock>
            <div>
              <ManagedResourceFoldersDialog
                #default="{ open }"
                :app-name="formData.name + (isManagedFileResource ? 'ᵠ ' : ' ')"
                :resource-identifier="data?.identifier || formData.identifier"
                v-model="formData.virtualFolders"
              >
                <Button @click="open">
                  <template #icon>
                    <svg viewBox="0 0 24 24">
                      <path
                        d="M8.207 4c.46 0 .908.141 1.284.402l.156.12L12.022 6.5h7.728a2.25 2.25 0 0 1 2.229 1.938l.016.158.005.154v9a2.25 2.25 0 0 1-2.096 2.245L19.75 20H4.25a2.25 2.25 0 0 1-2.245-2.096L2 17.75V6.25a2.25 2.25 0 0 1 2.096-2.245L4.25 4h3.957Zm1.44 5.979a2.25 2.25 0 0 1-1.244.512l-.196.009-4.707-.001v7.251c0 .38.282.694.648.743l.102.007h15.5a.75.75 0 0 0 .743-.648l.007-.102v-9a.75.75 0 0 0-.648-.743L19.75 8h-7.729L9.647 9.979ZM8.207 5.5H4.25a.75.75 0 0 0-.743.648L3.5 6.25v2.749L8.207 9a.75.75 0 0 0 .395-.113l.085-.06 1.891-1.578-1.89-1.575a.75.75 0 0 0-.377-.167L8.207 5.5Z"
                        fill="currentColor"
                      />
                    </svg>
                  </template>
                  {{ t('registryApps.manager.appProperties.manageVirtualFolders') }}
                </Button>
              </ManagedResourceFoldersDialog>
            </div>
          </Field>
          <Field no-label-focus v-if="isRemoteApp && formData.remoteAppProperties">
            <TextBlock flex>
              {{ t('registryApps.properties.fileTypeAssociations') }}
              <LockedPropertyIcon v-if="isFieldLocked('remoteapplicationfileextensions:s')" />
            </TextBlock>
            <div>
              <EditFileTypeAssociationsDialog
                #default="{ open }"
                v-model="formData.remoteAppProperties.fileTypeAssociations"
                v-model:pending-icons="pendingFileTypeIcons"
                :locked="isFieldLocked('remoteapplicationfileextensions:s')"
                :app-name="formData.name + (isManagedFileResource ? 'ᵠ ' : ' ')"
                :resource-identifier="data?.identifier || formData.identifier"
                :is-managed-file-resource="isManagedFileResource"
                :fallback-icon-path="formData.iconPath"
                :fallback-icon-index="parseInt(formData.iconIndex)"
              >
                <Button @click="open">
                  <template #icon>
                    <svg viewBox="0 0 24 24">
                      <path
                        d="M12 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4ZM6 12a5.999 5.999 0 1 1 11.986.368l-2.66 2.66a4.499 4.499 0 1 0-.301.301l-2.535 2.535c-.04.04-.08.082-.118.124A5.999 5.999 0 0 1 6.001 12Zm5.998-8.5a8.501 8.501 0 0 1 8.443 7.512 3.293 3.293 0 0 1 1.529.237C21.587 6.077 17.269 2 11.999 2 6.477 2 2 6.477 2 12c0 5.186 3.947 9.45 9 9.951-.002-.177.018-.36.065-.545l.233-.934A8.501 8.501 0 0 1 12 3.5Zm7.1 9.17-5.9 5.9a2.685 2.685 0 0 0-.707 1.248l-.457 1.83a1.087 1.087 0 0 0 1.317 1.319l1.83-.458a2.684 2.684 0 0 0 1.248-.706l5.9-5.902a2.285 2.285 0 0 0-3.23-3.231Z"
                        fill="currentColor"
                      />
                    </svg>
                  </template>
                  {{ t('registryApps.manager.appProperties.configureFileTypeAssociations') }}
                </Button>
              </EditFileTypeAssociationsDialog>
            </div>
          </Field>
          <Field no-label-focus>
            <TextBlock flex>{{ t('registryApps.properties.userAssignment') }}</TextBlock>
            <div>
              <ManagedResourceSecurityDialog
                #default="{ open }"
                :app-name="formData.name + (isManagedFileResource ? 'ᵠ ' : ' ')"
                v-model="formData.securityDescription"
              >
                <Button @click="open">
                  <template #icon>
                    <svg viewBox="0 0 24 24">
                      <path
                        d="M4 13.999 13 14a2 2 0 0 1 1.995 1.85L15 16v1.5C14.999 21 11.284 22 8.5 22c-2.722 0-6.335-.956-6.495-4.27L2 17.5v-1.501c0-1.054.816-1.918 1.85-1.995L4 14ZM15.22 14H20c1.054 0 1.918.816 1.994 1.85L22 16v1c-.001 3.062-2.858 4-5 4a7.16 7.16 0 0 1-2.14-.322c.336-.386.607-.827.802-1.327A6.19 6.19 0 0 0 17 19.5l.267-.006c.985-.043 3.086-.363 3.226-2.289L20.5 17v-1a.501.501 0 0 0-.41-.492L20 15.5h-4.051a2.957 2.957 0 0 0-.595-1.34L15.22 14H20h-4.78ZM4 15.499l-.1.01a.51.51 0 0 0-.254.136.506.506 0 0 0-.136.253l-.01.101V17.5c0 1.009.45 1.722 1.417 2.242.826.445 2.003.714 3.266.753l.317.005.317-.005c1.263-.039 2.439-.308 3.266-.753.906-.488 1.359-1.145 1.412-2.057l.005-.186V16a.501.501 0 0 0-.41-.492L13 15.5l-9-.001ZM8.5 3a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9Zm9 2a3.5 3.5 0 1 1 0 7 3.5 3.5 0 0 1 0-7Zm-9-.5c-1.654 0-3 1.346-3 3s1.346 3 3 3 3-1.346 3-3-1.346-3-3-3Zm9 2c-1.103 0-2 .897-2 2s.897 2 2 2 2-.897 2-2-.897-2-2-2Z"
                        fill="currentColor"
                      />
                    </svg>
                  </template>
                  {{ t('registryApps.manager.appProperties.manageUserAssignment') }}
                </Button>
              </ManagedResourceSecurityDialog>
            </div>
          </Field>
          <Field v-if="data?.source !== ManagedResourceSource.CentralPublishedResourcesDesktop">
            <TextBlock>{{ t('registryApps.properties.key') }}</TextBlock>
            <TextBox v-model:value="formData.identifier"></TextBox>
          </Field>
          <Field no-label-focus v-if="isManagedFileResource || capabilities.supportsCentralizedPublishing">
            <TextBlock flex>{{ t('registryApps.properties.customizeRdpFile') }}</TextBlock>
            <div>
              <RdpFilePropertiesDialog
                #default="{ open }"
                :name="formData.name + (isManagedFileResource ? 'ᵠ ' : ' ')"
                :model-value="formData.rdpFileString"
                @update:model-value="
                  (newValue) => {
                    if (formData) {
                      formData.rdpFileString = generateRdpFileContents(newValue);
                    }
                  }
                "
                :disabled-fields="[
                  'full address:s',
                  'remoteapplicationcmdline:s',
                  'remoteapplicationfileextensions:s',
                  'remoteapplicationmode:i',
                  'remoteapplicationname:s',
                  'remoteapplicationprogram:s',
                  'workspace id:s',
                ]"
                :hidden-groups="isRemoteApp ? undefined : ['remoteapp']"
                mode="edit"
                :source="formData?.source !== undefined ? { source: formData.source } : undefined"
              >
                <Button @click="open">
                  <template #icon>
                    <svg viewBox="0 0 24 24">
                      <path
                        d="M21.03 2.97a3.578 3.578 0 0 1 0 5.06L9.062 20a2.25 2.25 0 0 1-.999.58l-5.116 1.395a.75.75 0 0 1-.92-.921l1.395-5.116a2.25 2.25 0 0 1 .58-.999L15.97 2.97a3.578 3.578 0 0 1 5.06 0ZM15 6.06 5.062 16a.75.75 0 0 0-.193.333l-1.05 3.85 3.85-1.05A.75.75 0 0 0 8 18.938L17.94 9 15 6.06Zm2.03-2.03-.97.97L19 7.94l.97-.97a2.079 2.079 0 0 0-2.94-2.94Z"
                        fill="currentColor"
                      />
                    </svg>
                  </template>
                  {{ t('registryApps.manager.appProperties.customizeRdpFile') }}
                </Button>
              </RdpFilePropertiesDialog>
            </div>
          </Field>
        </FieldSet>
        <FieldSet v-if="data?.source !== ManagedResourceSource.CentralPublishedResourcesDesktop">
          <template #legend>
            <TextBlock flex variant="bodyLarge">{{
              t('registryApps.manager.appProperties.sections.dangerZone')
            }}</TextBlock>
          </template>
          <Field>
            <div>
              <Button @click="attemptDelete(close)">
                <template #icon>
                  <svg viewBox="0 0 24 24">
                    <path
                      d="M12 1.75a3.25 3.25 0 0 1 3.245 3.066L15.25 5h5.25a.75.75 0 0 1 .102 1.493L20.5 6.5h-.796l-1.28 13.02a2.75 2.75 0 0 1-2.561 2.474l-.176.006H8.313a2.75 2.75 0 0 1-2.714-2.307l-.023-.174L4.295 6.5H3.5a.75.75 0 0 1-.743-.648L2.75 5.75a.75.75 0 0 1 .648-.743L3.5 5h5.25A3.25 3.25 0 0 1 12 1.75Zm6.197 4.75H5.802l1.267 12.872a1.25 1.25 0 0 0 1.117 1.122l.127.006h7.374c.6 0 1.109-.425 1.225-1.002l.02-.126L18.196 6.5ZM13.75 9.25a.75.75 0 0 1 .743.648L14.5 10v7a.75.75 0 0 1-1.493.102L13 17v-7a.75.75 0 0 1 .75-.75Zm-3.5 0a.75.75 0 0 1 .743.648L11 10v7a.75.75 0 0 1-1.493.102L9.5 17v-7a.75.75 0 0 1 .75-.75Zm1.75-6a1.75 1.75 0 0 0-1.744 1.606L10.25 5h3.5A1.75 1.75 0 0 0 12 3.25Z"
                      fill="currentColor"
                    />
                  </svg>
                </template>
                {{
                  isRemoteApp
                    ? t('registryApps.manager.appProperties.removeApp')
                    : t('registryApps.manager.appProperties.removeDesktop')
                }}
              </Button>
            </div>
          </Field>
        </FieldSet>
      </div>
    </template>

    <template #footer="{ close }">
      <Button @click="attemptSave(close)" :loading="saving" :disabled="!macAddressIsValid">{{
        t('dialog.ok')
      }}</Button>
      <Button @click="close">{{ t('dialog.close') }}</Button>
    </template>
  </ContentDialog>
</template>

<style scoped>
  .field-hint {
    color: var(--wui-text-secondary);
  }
  .field-hint.invalid {
    color: var(--wui-text-error);
  }
  .current {
    color: var(--wui-text-primary);
    font-family: var(--wui-font-family-text);
    font-size: 13px;
    margin: 0;
    opacity: 0.84;
  }
</style>
