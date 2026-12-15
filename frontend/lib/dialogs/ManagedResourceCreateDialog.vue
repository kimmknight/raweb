<script setup lang="ts">
  import {
    Button,
    ContentDialog,
    Field,
    FieldSet,
    IconButton,
    InfoBar,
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
    hashString,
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
  import { CommandLineMode, ManagedResourceSource } from '$utils/schemas/ResourceManagementSchemas';
  import { entranceIn, fadeOut } from '$utils/transitions';
  import { unproxify } from '$utils/unproxify';
  import { useTranslation } from 'i18next-vue';
  import { storeToRefs } from 'pinia';
  import { computed, defineEmits, defineExpose, defineProps, nextTick, ref, useTemplateRef, watch } from 'vue';
  import z from 'zod';
  import ManagedResourceFoldersDialog from './ManagedResourceFoldersDialog.vue';

  const { iisBase, capabilities, docsUrl } = useCoreDataStore();
  const { authUser } = storeToRefs(useCoreDataStore());
  const { t } = useTranslation();

  const openDate = ref<number | null>(null);
  const {
    isManagedFileResource = false,
    isRemoteApp = true,
    initialData,
    bulkWizard,
  } = defineProps<{
    /** whether the resource is a .resource in App_Data/managed-resources */
    isManagedFileResource?: boolean;
    /** whether the resource is a RemoteApp or a full desktop */
    isRemoteApp?: boolean;
    /** initial values to show in the dialog */
    initialData?: CreationData;
    /* if provided, indicates that this dialog is being used as one step in a multi-file import */
    bulkWizard?: {
      currentIndex: number;
      totalCount: number;
    };
  }>();

  interface CreationData {
    identifier: string;
    name?: string;
    path?: string;
    iconPath?: string;
    iconIndex?: number;
    commandLine?: string;
    commandLineOption?: CommandLineMode;
    includeInWorkspace?: boolean;
    rdpFileString?: string;
    fileTypeAssociations?: z.infer<typeof ResourceManagementSchemas.RegistryRemoteApp.FileTypeAssociation>[];
    securityDescription?: z.infer<
      typeof ResourceManagementSchemas.RegistryRemoteApp.App
    >['securityDescription'];
    virtualFolders?: string[];
    /** managed .resource files only: the MAC address used to wake the device over the network */
    macAddress?: string;
    /** managed .resource files only: the guacd "server-layout" value used for web client connections */
    serverLayout?: string;

    lightIconBlob?: Blob;
    darkIconBlob?: Blob;
  }

  const isCentrallyPublishedResource = computed(() => {
    return !isManagedFileResource && capabilities.supportsCentralizedPublishing;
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

  const contentElem = useTemplateRef<HTMLDivElement | null>('contentElem');

  const browserSupportsImageUpload = 'toBase64' in Uint8Array.prototype;
  const uploadedLightIconBlob = ref<Blob | null>(null);
  const uploadedDarkIconBlob = ref<Blob | null>(null);
  const pendingFileTypeIcons = ref<Record<string, Blob>>({});
  const uploadedLightIconUrl = useObjectUrl(uploadedLightIconBlob);
  const uploadedDarkIconUrl = useObjectUrl(uploadedDarkIconBlob);
  const processingLightIcon = ref(false);
  const processingDarkIcon = ref(false);
  function resetLightIconToDefault() {
    uploadedLightIconBlob.value = null;
  }
  function resetDarkIconToDefault() {
    uploadedDarkIconBlob.value = null;
  }

  // create a local copy of the data for editing
  const formData = ref<(Omit<CreationData, 'iconIndex'> & { iconIndex?: string }) | null>(null);
  watch(
    [() => initialData, openDate],
    () => {
      if (initialData) {
        if (!initialData.iconIndex) {
          initialData.iconIndex = 0;
        }

        const { lightIconBlob, darkIconBlob, ...rest } = initialData;

        formData.value = JSON.parse(JSON.stringify(rest));
        uploadedLightIconBlob.value = initialData.lightIconBlob || null;
        uploadedDarkIconBlob.value = initialData.darkIconBlob || null;

        // convert iconIndex to string for TextBox
        if (formData.value) {
          formData.value.iconIndex = String(initialData?.iconIndex ?? 0);
        }
      }
    },
    { immediate: true }
  );
  function clearDialogData() {
    saving.value = false;
    formData.value = null;
    saveError.value = null;
    openDate.value = null;
    uploadedLightIconBlob.value = null;
    uploadedDarkIconBlob.value = null;
    pendingFileTypeIcons.value = {};
    if (contentElem.value) {
      contentElem.value.closest('.content-dialog-body')?.scrollTo(0, 0);
    }
  }

  var isContentVisible = ref(true);
  async function fadeOutDialogContent() {
    if (contentElem.value) {
      isContentVisible.value = false;
      await fadeOut(contentElem.value);
    }
  }
  async function revertToInitialData(fadeOut = true) {
    if (fadeOut) {
      await fadeOutDialogContent();
    }

    clearDialogData();
    openDate.value = Date.now();

    if (contentElem.value) {
      await nextTick();
      isContentVisible.value = true;
      await entranceIn(contentElem.value);
    }
  }

  const emit = defineEmits<{
    (
      e: 'afterSave',
      event: PreventableEvent<{
        next: () => void;
        /** The management identifier of the resource that was just saved */
        identifier: string;
        revertToInitialData: (fadeOut?: boolean) => Promise<void>;
        fadeOutDialogContent: () => Promise<void>;
      }>
    ): void;
    (
      e: 'afterSkip',
      event: PreventableEvent<{
        next: () => void;
        revertToInitialData: (fadeOut?: boolean) => Promise<void>;
        fadeOutDialogContent: () => Promise<void>;
      }>
    ): void;
    (e: 'onClose'): void;
  }>();

  const saving = ref(false);
  const saveError = ref<Error | null>(null);
  async function attemptSave(close: () => void, depth = 0) {
    if (!formData.value) {
      return;
    }

    saving.value = true;

    // build a schema that requires remoteAppProperties only if this is a RemoteApp
    const schema = ResourceManagementSchemas.RegistryRemoteApp.AppNotPreprocessed.extend({
      remoteAppProperties: isRemoteApp
        ? ResourceManagementSchemas.RegistryRemoteApp.RemoteAppProperties
        : z.undefined(),
      managedIconLightBase64: isManagedFileResource ? z.string().optional() : z.undefined(),
      managedIconDarkBase64: isManagedFileResource ? z.string().optional() : z.undefined(),
      managedFileTypeIconsBase64: isManagedFileResource
        ? z.record(z.string(), z.string()).optional()
        : z.undefined(),
    });

    const fileTypeIconEntries = Object.entries(pendingFileTypeIcons.value).filter(([, blob]) => blob.size > 0);
    const managedFileTypeIconsBase64 =
      isManagedFileResource && isRemoteApp && fileTypeIconEntries.length > 0
        ? Object.fromEntries(
            await Promise.all(
              fileTypeIconEntries.map(async ([extension, blob]) => {
                const bytes = new Uint8Array(await blob.arrayBuffer());
                return [extension, bytes.toBase64?.() ?? ''] as const;
              })
            )
          )
        : undefined;

    var identifierOrHash =
      formData.value.identifier || (await hashString(formData.value.path + (formData.value.commandLine || '')));
    const dataToSend = schema.safeParse({
      identifier: identifierOrHash,
      source: isManagedFileResource
        ? ManagedResourceSource.File
        : capabilities.supportsCentralizedPublishing
          ? ManagedResourceSource.CentralPublishedResourcesApp
          : ManagedResourceSource.TSAppAllowList, // Note: the server will decide between TSAppAllowList and CentralPublishedResourcesApp
      name: formData.value.name || identifierOrHash,
      remoteAppProperties: isRemoteApp
        ? {
            applicationPath: formData.value.path || '',
            commandLineOption: formData.value.commandLineOption || CommandLineMode.Optional,
            commandLine: formData.value.commandLine || '',
            fileTypeAssociations:
              formData.value.fileTypeAssociations?.map((fta) => {
                return {
                  ...fta,
                  iconIndex: fta.iconIndex ?? 0,
                };
              }) || [],
          }
        : undefined,
      iconPath: formData.value.iconPath || '',
      iconIndex: parseInt(formData.value.iconIndex || '0'),
      includeInWorkspace: formData.value.includeInWorkspace || true,
      securityDescription: formData.value.securityDescription,
      rdpFileString: formData.value.rdpFileString
        ? normalizeRdpFileString(formData.value.rdpFileString)
        : undefined,
      securityDescriptorSddl: undefined,
      macAddress: isManagedFileResource
        ? normalizeMacAddress(formData.value.macAddress) || undefined
        : undefined,
      serverLayout: isManagedFileResource ? formData.value.serverLayout || undefined : undefined,
      managedIconLightBase64:
        isManagedFileResource && uploadedLightIconBlob.value
          ? await uploadedLightIconBlob.value
              .arrayBuffer()
              .then((buffer) => new Uint8Array(buffer))
              .then((bytes) => bytes.toBase64?.())
          : undefined,
      managedIconDarkBase64:
        isManagedFileResource && uploadedDarkIconBlob.value
          ? await uploadedDarkIconBlob.value
              .arrayBuffer()
              .then((buffer) => new Uint8Array(buffer))
              .then((bytes) => bytes.toBase64?.())
          : undefined,
      managedFileTypeIconsBase64,
      virtualFolders: formData.value.virtualFolders || ['/'],
    } satisfies z.infer<typeof schema>);

    if (!dataToSend.success) {
      saveError.value = new Error(
        'Something is wrong with the data you are trying to save. Please review your changes and try again. For more details, see the browser console.'
      );
      console.error('Validation errors when saving registered RemoteApp:', z.treeifyError(dataToSend.error));
      saving.value = false;
      return;
    }

    // send the updated fields to the server
    await fetch(`${iisBase}api/management/resources/registered`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(dataToSend.data),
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

          // retryWithSudo will try to save again, so we do not want to show an error unless retryWithSudo fails
          throw 'suppress-error';
        }

        if (res.status === 409) {
          throw new Error(t('registryApps.manager.create.409'));
        }

        if (!res.ok) {
          const errorJson = await res.json().catch((e) => '(no json body)');
          if (
            errorJson &&
            typeof errorJson === 'object' &&
            ('Message' in errorJson || 'ExceptionMessage' in errorJson || 'detail' in errorJson)
          ) {
            throw new Error(errorJson.ExceptionMessage || errorJson.Message || errorJson.detail);
          } else {
            throw new Error(
              `Error updating registered RemoteApp ${formData.value?.identifier}: ${res.status} ${
                res.statusText
              } ${JSON.stringify(errorJson)}`
            );
          }
        }
      })
      .then(() => {
        const next = () => {
          // discard working copy
          clearDialogData();

          close();
        };

        const event = new PreventableEvent({
          next,
          identifier: identifierOrHash,
          revertToInitialData,
          fadeOutDialogContent,
        });
        emit('afterSave', event);
        if (!event.defaultPrevented) {
          next();
        }
      })
      .catch((err) => {
        if (err === 'suppress-error') {
          return;
        }

        saving.value = false;

        if (err instanceof Error) {
          saveError.value = err;
        } else {
          saveError.value = new Error('An unknown error occurred while saving.');
        }
        console.error(err);
      });
  }

  function skip(close: () => void) {
    const next = () => {
      clearDialogData();
      close();
    };

    const event = new PreventableEvent({ next, revertToInitialData, fadeOutDialogContent });
    emit('afterSkip', event);

    if (!event.defaultPrevented) {
      console.error(
        'afterSkip event must be be prevented and fully handled by the parent component to ensure proper flow. Hiding content instead.'
      );

      fadeOut(contentElem.value);

      // discard working copy
      clearDialogData();
    }
  }

  /**
   * Determines which fields have been modified in the form data compared to the original data.
   */
  function getModifiedFields() {
    const updatedFields: Partial<CreationData> = {};
    for (const key in formData.value) {
      // special case: convert back to number
      if (key === 'iconIndex') {
        if (Number(formData.value.iconIndex) !== initialData?.iconIndex) {
          updatedFields.iconIndex = Number(formData.value.iconIndex);
        }
        continue;
      }

      // special case: strip out empty values and normalize order
      if (key === 'rdpFileString') {
        const original = normalizeRdpFileString(initialData?.rdpFileString);
        const modified = normalizeRdpFileString(formData.value.rdpFileString);
        if (original !== modified) {
          updatedFields.rdpFileString = modified;
        }
        continue;
      }

      if (
        JSON.stringify(formData.value[key as keyof typeof formData.value]) !==
        JSON.stringify(initialData?.[key as keyof typeof initialData])
      ) {
        updatedFields[key as keyof typeof updatedFields] = formData.value[
          key as keyof typeof formData.value
        ] as any;
      }
    }
    return updatedFields;
  }

  // track whether any fields have been modified
  const isModified = computed(() => {
    if (!formData.value) {
      return false;
    }
    const modifiedFields = getModifiedFields();
    return Object.keys(modifiedFields).length > 0;
  });

  const externalAddress = computed({
    get() {
      if (!openDate.value || !isManagedFileResource || !formData.value?.rdpFileString) {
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
      if (!formData.value || !isManagedFileResource) {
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

  const contentDialog = useTemplateRef<InstanceType<typeof ContentDialog> | null>('contentDialog');
  defineExpose({
    open: () => {
      unproxify(contentDialog.value)?.open();
    },
  });

  const hasRequiredFields = computed(() => {
    return (
      formData.value &&
      formData.value.name &&
      formData.value.name.trim().length > 0 &&
      (!isManagedFileResource || externalAddress.value) &&
      (isRemoteApp ? formData.value.path && formData.value.path.trim().length > 0 : true) &&
      formData.value.identifier &&
      formData.value.identifier.trim().length > 0 &&
      macAddressIsValid.value
    );
  });

  /**
   * Whether the MAC address currently entered can be saved. The field is optional,
   * so an empty value is valid and leaves the resource without a MAC address.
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

  function iconPath(theme: 'light' | 'dark', useDefault: true): string;
  function iconPath(theme?: 'light' | 'dark', useDefault?: boolean): string | null;
  function iconPath(theme: 'light' | 'dark' = 'light', useDefault = false) {
    if (!formData.value) {
      return '';
    }

    if (isManagedFileResource && !useDefault) {
      if (theme === 'light' && !uploadedLightIconBlob.value) {
        return null;
      }
      if (theme === 'dark' && !uploadedDarkIconBlob.value) {
        return null;
      }
    }

    if (isManagedFileResource && theme === 'light' && uploadedLightIconBlob.value) {
      return uploadedLightIconUrl.value || null;
    }
    if (isManagedFileResource && theme === 'dark' && uploadedDarkIconBlob.value) {
      return uploadedDarkIconUrl.value || null;
    }

    return `${iisBase}${buildManagedIconPath(
      isManagedFileResource
        ? {
            identifier: useDefault ? '' : formData.value.identifier,
            isRemoteApp: isRemoteApp,
            isManagedFileResource: true,
          }
        : {
            iconPath: useDefault ? '' : formData.value?.iconPath,
            iconIndex: formData.value.iconIndex,
            isRemoteApp: false,
            isManagedFileResource: false,
          },
      openDate.value,
      theme
    )}`;
  }

  const connectionsDisabledErrorHelpHref = `${docsUrl}/security/error-5017/`;

  const title = computed(
    () =>
      t('registryApps.manager.create.titleWithType', {
        type: isRemoteApp
          ? t('registryApps.manager.create.typeRemoteApp')
          : t('registryApps.manager.create.typeDesktop'),
        defaultValue: t('registryApps.manager.create.title'),
      }) + (isManagedFileResource ? 'ᵠ ' : '')
  );
</script>

<template>
  <ContentDialog
    ref="contentDialog"
    @after-open="
      () => {
        openDate = Date.now();
      }
    "
    @close="
      async (event) => {
        // ensure user wants to close if there are unsaved changes
        if (isModified) {
          event.preventDefault();

          showConfirm(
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
              clearDialogData();
            })
            .catch(() => {}); // user cancelled closing
        } else {
          emit('onClose');

          // discard the working copy
          clearDialogData();
        }
      }
    "
    @save-keyboard-shortcut="(close) => attemptSave(close)"
    :close-on-backdrop-click="false"
    :titlebar="
      bulkWizard
        ? `${t('registryApps.import.title')} (${t('registryApps.import.progressTitle', { current: bulkWizard.currentIndex + 1, total: bulkWizard.totalCount })}) – ${title}`
        : undefined
    "
    :title="bulkWizard ? undefined : title"
    size="max"
    max-height="760px"
    fill-height
  >
    <template #opener="{ close, open, popoverId }">
      <slot name="default" :close="close" :open="open" :popover-id="popoverId" />
    </template>

    <template #default="{ close, popoverId }">
      <div ref="contentElem">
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
              <TextBlock block variant="bodyLarge">{{
                t('registryApps.manager.appProperties.sections.desktop')
              }}</TextBlock>
            </template>
            <Field>
              <TextBlock>{{ t('registryApps.properties.displayName') }}</TextBlock>
              <TextBox v-model:value="formData.name"></TextBox>
            </Field>
            <Field v-if="isManagedFileResource">
              <TextBlock>{{ t('registryApps.properties.externalAddress') }}</TextBlock>
              <TextBox v-model:value="externalAddress"></TextBox>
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
          <FieldSet v-if="isRemoteApp">
            <template #legend>
              <TextBlock block variant="bodyLarge">{{
                t('registryApps.manager.appProperties.sections.application')
              }}</TextBlock>
            </template>
            <Field>
              <TextBlock>{{ t('registryApps.properties.displayName') }}</TextBlock>
              <TextBox v-model:value="formData.name"></TextBox>
            </Field>
            <Field>
              <TextBlock>{{ t('registryApps.properties.appPath') }}</TextBlock>
              <TextBox v-model:value="formData.path"></TextBox>
            </Field>
            <Field>
              <TextBlock>{{ t('registryApps.properties.cmdLineArgs') }}</TextBlock>
              <TextBox v-model:value="formData.commandLine"></TextBox>
            </Field>
            <Field v-if="isManagedFileResource">
              <TextBlock>{{ t('registryApps.properties.externalAddress') }}</TextBlock>
              <TextBox v-model:value="externalAddress"></TextBox>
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
              <TextBlock block variant="bodyLarge">{{
                t('registryApps.manager.appProperties.sections.icon')
              }}</TextBlock>
            </template>
            <Field>
              <TextBlock>{{ t('registryApps.properties.iconPath') }}</TextBlock>
              <div class="split">
                <TextBox v-model:value="formData.iconPath"></TextBox>
                <img
                  :src="`${iisBase}api/management/resources/icon?path=${encodeURIComponent(
                    formData.iconPath ?? ''
                  )}&index=${formData.iconIndex || -1}&__cacheBust=${openDate}`"
                  alt=""
                  width="24"
                  height="24"
                />
              </div>
            </Field>
            <Field>
              <TextBlock>{{ t('registryApps.properties.iconIndex') }}</TextBlock>
              <div class="split">
                <TextBox v-model:value="formData.iconIndex"></TextBox>
                <PickIconIndexDialog
                  :icon-path="formData.iconPath ?? ''"
                  :current-index="parseInt(formData.iconIndex ?? '0')"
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
              <TextBlock block variant="bodyLarge" v-if="isRemoteApp">
                {{ t('registryApps.manager.appProperties.sections.icon') }}
              </TextBlock>
              <TextBlock block variant="bodyLarge" v-else>
                {{ t('registryApps.manager.appProperties.sections.wallpaper') }}
              </TextBlock>
            </template>

            <div class="split">
              <Field no-label-focus class="group">
                <TextBlock block variant="body">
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
                  <IconButton class="dismiss" @click="resetLightIconToDefault" v-if="uploadedLightIconBlob">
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
                <TextBlock block variant="body">
                  {{ t('registryApps.properties.managedIcon.dark') }}
                </TextBlock>
                <div class="stack">
                  <img
                    :src="
                      uploadedDarkIconUrl || iconPath('dark') || iconPath('light') || iconPath('dark', true)
                    "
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
                        (event.target as HTMLImageElement).src = iconPath('light') || iconPath('dark', true);
                      }
                    "
                  />
                  <IconButton class="dismiss" @click="resetDarkIconToDefault" v-if="uploadedDarkIconBlob">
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
              <TextBlock block variant="bodyLarge">{{
                t('registryApps.manager.appProperties.sections.advanced')
              }}</TextBlock>
            </template>
            <Field>
              <TextBlock block>{{ t('registryApps.properties.includeInWorkspace') }}</TextBlock>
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
                <option v-for="{ value, label } in guacdKeyboardLayouts" :key="value" :value>
                  {{ label }}
                </option>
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
              <TextBlock block>{{ t('registryApps.properties.virtualFolders') }}</TextBlock>
              <div>
                <ManagedResourceFoldersDialog
                  #default="{ open }"
                  :app-name="formData.name + (isManagedFileResource ? 'ᵠ ' : ' ')"
                  :resource-identifier="formData.identifier"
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
            <Field no-label-focus v-if="isRemoteApp">
              <TextBlock block>{{ t('registryApps.properties.fileTypeAssociations') }}</TextBlock>
              <div>
                <EditFileTypeAssociationsDialog
                  #default="{ open }"
                  :app-name="formData.name + (isManagedFileResource ? 'ᵠ ' : ' ')"
                  :resource-identifier="formData.identifier"
                  v-model="formData.fileTypeAssociations"
                  v-model:pending-icons="pendingFileTypeIcons"
                  :is-managed-file-resource="isManagedFileResource"
                  :fallback-icon-path="formData.iconPath"
                  :fallback-icon-index="parseInt(formData.iconIndex || '0')"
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
              <TextBlock block>{{ t('registryApps.properties.userAssignment') }}</TextBlock>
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
                          d="M12 1.999c5.487 0 9.942 4.419 10 9.892a6.064 6.064 0 0 1-1.525-.566 8.486 8.486 0 0 0-.21-1.326h-1.942a1.618 1.618 0 0 0-.648 0h-.769c.012.123.023.246.032.37a7.858 7.858 0 0 1-1.448.974c-.016-.46-.047-.908-.094-1.343H8.604a18.968 18.968 0 0 0 .135 5H12v1.5H9.06c.653 2.414 1.786 4.002 2.94 4.002.276 0 .551-.091.819-.263a6.938 6.938 0 0 0 1.197 1.56c-.652.133-1.326.203-2.016.203-5.524 0-10.002-4.478-10.002-10.001C1.998 6.477 6.476 1.998 12 1.998ZM7.508 16.501H4.785a8.532 8.532 0 0 0 4.095 3.41c-.523-.82-.954-1.846-1.27-3.015l-.102-.395ZM7.093 10H3.735l-.004.017a8.524 8.524 0 0 0-.233 1.984c0 1.056.193 2.067.545 3h3.173a20.301 20.301 0 0 1-.218-3c0-.684.033-1.354.095-2.001Zm1.788-5.91-.023.008A8.531 8.531 0 0 0 4.25 8.5h3.048c.313-1.752.86-3.278 1.583-4.41ZM12 3.499l-.116.005C10.618 3.62 9.396 5.622 8.828 8.5h6.343c-.566-2.87-1.784-4.869-3.045-4.995L12 3.5Zm3.12.59.106.175c.67 1.112 1.178 2.572 1.475 4.237h3.048a8.533 8.533 0 0 0-4.338-4.29l-.291-.121Zm7.38 8.888c-1.907-.172-3.434-1.287-4.115-1.87a.601.601 0 0 0-.77 0c-.682.583-2.21 1.698-4.116 1.87a.538.538 0 0 0-.5.523V17c0 4.223 4.094 5.716 4.873 5.962a.42.42 0 0 0 .255 0c.78-.246 4.872-1.74 4.872-5.962v-3.5a.538.538 0 0 0-.5-.523Z"
                          fill="currentColor"
                        />
                      </svg>
                    </template>
                    {{ t('registryApps.manager.appProperties.manageUserAssignment') }}
                  </Button>
                </ManagedResourceSecurityDialog>
              </div>
            </Field>
            <Field>
              <TextBlock>{{ t('registryApps.properties.key') }}</TextBlock>
              <TextBox v-model:value="formData.identifier"></TextBox>
            </Field>
            <Field no-label-focus v-if="isManagedFileResource || capabilities.supportsCentralizedPublishing">
              <TextBlock block>{{ t('registryApps.properties.customizeRdpFile') }}</TextBlock>
              <div>
                <RdpFilePropertiesDialog
                  #default="{ open }"
                  :name="formData.name + (isManagedFileResource ? 'ᵠ ' : ' ')"
                  :model-value="`${formData.rdpFileString}
                remoteapplicationcmdline:s:${formData.commandLine || ''}
                remoteapplicationfileextensions:s:${(formData.fileTypeAssociations || [])
                  .map((fta) => fta.extension)
                  .join(',')}
                remoteapplicationname:s:${formData.name || ''}
                remoteapplicationprogram:s:||${formData.identifier || ''}
                `"
                  @update:model-value="
                    (newValue) => {
                      if (!formData) {
                        return;
                      }
                      formData.rdpFileString = generateRdpFileContents(newValue);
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
                  mode="create"
                  :source="{
                    source: isManagedFileResource
                      ? ManagedResourceSource.File
                      : capabilities.supportsCentralizedPublishing
                        ? ManagedResourceSource.CentralPublishedResourcesApp
                        : ManagedResourceSource.TSAppAllowList,
                  }"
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
        </div>
      </div>
    </template>

    <template #footer="{ close }">
      <Button
        @click="attemptSave(close)"
        :loading="saving"
        :disabled="!hasRequiredFields || !openDate || !isContentVisible"
      >
        {{ t('dialog.ok') }}
      </Button>
      <Button
        @click="skip(close)"
        :loading="saving"
        :disabled="!hasRequiredFields || !openDate || !isContentVisible"
        v-if="bulkWizard"
      >
        {{ t('dialog.skip') }}
      </Button>
      <Button @click="close">
        {{ t('dialog.cancel') }}
      </Button>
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
