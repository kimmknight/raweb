<script setup lang="ts">
  import { RdpFilePropertiesDialog } from '$dialogs';
  import { useCoreDataStore } from '$stores';
  import { raw, useWebfeedData } from '$utils';
  import { computed, ref, useTemplateRef, watch } from 'vue';
  import TerminalServerPickerDialog from './TerminalServerPickerDialog.vue';

  const { terminalServerAliases } = useCoreDataStore();

  type Resource = NonNullable<
    Awaited<ReturnType<typeof import('$utils').getAppsAndDevices>>
  >['resources'][number];

  const { resource } = defineProps<{
    resource: Resource;
  }>();

  const tsPickerDialog = useTemplateRef<typeof TerminalServerPickerDialog>('tsPickerDialog');
  const openTsPickerDialog = computed(() => raw(tsPickerDialog.value)?.openDialog);
  const tsPickerDialogIsOpen = computed(() => raw(tsPickerDialog.value)?.isOpen);
  const selectedTerminalServer = ref<Resource['hosts'][number]['id']>();

  const selectedHost = computed(() => {
    return resource.hosts.find((host) => host.id === selectedTerminalServer.value);
  });
  const properties = computed(() => {
    return selectedHost.value?.rdp || undefined;
  });
  const isRemoteApp = computed(() => {
    return properties.value
      ? 'remoteapplicationmode' in properties.value && properties.value.remoteapplicationmode === 1
      : false;
  });

  const editMode = ref(false);
  function open(_editMode = false) {
    editMode.value = _editMode;

    // Step 1
    // open ther terminal server picker to determine which terminal
    // server's app/desktop properties should be shown
    if (!tsPickerDialogIsOpen.value && openTsPickerDialog.value) {
      openTsPickerDialog.value();
    }
  }

  type TerminalServerPickerDialogProps = InstanceType<typeof TerminalServerPickerDialog>['$props'];
  type TerminalServerPickerDialogOnCloseDetail = Parameters<
    NonNullable<TerminalServerPickerDialogProps['onClose']>
  >[0];
  function handleTerminalServerSelectorDialogClose(
    detail: TerminalServerPickerDialogOnCloseDetail,
    openPropsDialog: () => void
  ) {
    // Step 2
    // set the selected terminal server and open the properties dialog
    selectedTerminalServer.value = detail.selectedTerminalServer;
    openPropsDialog();
  }

  function resetSelectedTerminalServer() {
    // Step 3
    // reset the selected terminal server when the properties dialog is closed
    selectedTerminalServer.value = '';
  }

  const shouldRefreshWorkspace = ref(false);
  function handleAfterClose() {
    resetSelectedTerminalServer();
    if (shouldRefreshWorkspace.value) {
      emit('requestWorkspaceRefresh');
      shouldRefreshWorkspace.value = false;
    }
  }

  const emit = defineEmits<{
    (e: 'requestWorkspaceRefresh', managementIdentifiers?: string[]): void;
  }>();

  const { loading: workspaceLoading } = useWebfeedData();

  /**
   * The management identifiers to refresh after the selected host changes.
   * It is undefined when the host is unmanaged, so the whole workspace will be refreshed in that case.
   */
  const managementIdentifiers = computed(() => {
    const identifier = selectedHost.value?.source.managementIdentifier;
    return identifier ? [identifier] : undefined;
  });

  /** Keeps the dialogs open until the workspace has refreshed without the removed resource. */
  async function handleAfterRemoveFromRegistry(
    event: { preventDefault: () => void; detail: { next: () => void } },
    close: () => void
  ) {
    event.preventDefault();
    emit('requestWorkspaceRefresh', managementIdentifiers.value);
    if (workspaceLoading.value) {
      await new Promise<void>((resolve) => {
        const stop = watch(workspaceLoading, (isLoading) => {
          if (!isLoading) {
            stop();
            resolve();
          }
        });
      });
    }
    close();
    event.detail.next();
  }

  /** Keeps the dialogs open until the workspace has refreshed with the updated resource. */
  async function handleAfterSaveToRegistry(event: {
    preventDefault: () => void;
    detail: { next: () => void };
  }) {
    event.preventDefault();
    emit('requestWorkspaceRefresh', managementIdentifiers.value);
    if (workspaceLoading.value) {
      await new Promise<void>((resolve) => {
        const stop = watch(workspaceLoading, (isLoading) => {
          if (!isLoading) {
            stop();
            resolve();
          }
        });
      });
    }
    event.detail.next();
  }

  defineExpose({ openDialog: open });
</script>

<template>
  <RdpFilePropertiesDialog
    :terminal-server="terminalServerAliases[selectedTerminalServer || ''] ?? selectedTerminalServer"
    :model-value="properties"
    @after-close="handleAfterClose"
    @after-remove-from-registry="handleAfterRemoveFromRegistry"
    @after-save-to-registry="handleAfterSaveToRegistry"
    :mode="editMode ? 'edit' : 'view'"
    :source="selectedHost?.source"
    :hidden-groups="isRemoteApp ? undefined : ['remoteapp']"
    allow-edit-dialog
    :name="resource.title"
    #default="{ open }"
  >
    <TerminalServerPickerDialog
      :resource="resource"
      :title="$t('resource.tsPicker.propertiesTitle', { resourceTitle: resource.title })"
      ref="tsPickerDialog"
      force
      @close="(params) => handleTerminalServerSelectorDialogClose(params, open)"
    />
  </RdpFilePropertiesDialog>
</template>

<style scoped>
  .properties {
    display: flex;
    flex-direction: column;
    gap: 8px;

    position: relative;
    --offset: -24px;
    left: var(--offset);
    width: 100%;
    box-sizing: content-box;
    max-height: calc(var(--content-height) - 156px - 96px);
    overflow: auto;
    padding: 0 calc(var(--offset) * -1);
  }

  .property {
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  .property > .type-caption {
    user-select: text;
  }
</style>
