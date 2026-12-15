<script setup lang="ts">
  import {
    Button,
    createHeaderActionModelRefs,
    DesktopCard,
    GenericResourceCard,
    HeaderActions,
    ResourceGrid,
    ResourcesPageContextMenu,
    ResourcesStatusBar,
    TextBlock,
  } from '$components';
  import { useTranslation } from 'i18next-vue';
  import { computed } from 'vue';

  const { t } = useTranslation();

  const props = defineProps<import('./types.d.ts').PageProps>();

  const desktops = computed(() => {
    if (!props.data) return [];

    const desktops = props.data.resources.filter((resource) => resource.type === 'Desktop');

    // return separate dekstops for each host
    const everyDesktop = desktops.flatMap(({ hosts, ...resource }) => {
      return hosts.map((host) => {
        return {
          ...resource,
          hosts: [host], // only keep the current host for this desktop
        };
      });
    });

    return organize(everyDesktop, sortName.value, sortOrder.value, terminalServersFilter.value, query.value);
  });

  const { mode, sortName, sortOrder, terminalServersFilter, query, organize } = createHeaderActionModelRefs({
    defaults: { mode: 'card' },
    persist: 'desktops',
  });
</script>

<template>
  <div class="titlebar-row">
    <TextBlock variant="title" tag="h1">{{ t('devices.title') }}</TextBlock>
    <HeaderActions
      :data="props.data"
      v-model:mode="mode"
      v-model:sortName="sortName"
      v-model:sortOrder="sortOrder"
      v-model:query="query"
      :searchPlaceholder="t('devices.search')"
    />
  </div>

  <div v-if="query && desktops.length === 0" class="no-results">
    <TextBlock>{{ t('devices.noResults') }}</TextBlock>
    <Button variant="hyperlink" @click="query = ''">{{ t('devices.clearSearch') }}</Button>
  </div>

  <ResourceGrid
    v-else-if="mode === 'details'"
    mode="details"
    persist="desktops"
    :defaultHiddenColumns="['type']"
    v-model:sortName="sortName"
    v-model:sortOrder="sortOrder"
  >
    <GenericResourceCard
      v-for="resource in desktops"
      :key="resource.hosts[0].source.managementIdentifier ?? resource.id"
      :resource="resource"
      mode="details"
      @requestWorkspaceRefresh="(identifiers) => refreshWorkspace({}, identifiers)"
    />
  </ResourceGrid>

  <section v-else>
    <div v-if="mode === 'card'">
      <DesktopCard
        v-for="resource in desktops"
        :key="resource.hosts[0].source.managementIdentifier ?? resource.id"
        :resource="resource"
        @requestWorkspaceRefresh="(identifiers) => refreshWorkspace({}, identifiers)"
      />
    </div>
    <ResourceGrid :mode="mode" v-else>
      <GenericResourceCard
        v-for="resource in desktops"
        :key="resource.hosts[0].source.managementIdentifier ?? resource.id"
        :resource="resource"
        :mode="mode"
        @requestWorkspaceRefresh="(identifiers) => refreshWorkspace({}, identifiers)"
      />
    </ResourceGrid>
  </section>

  <ResourcesStatusBar v-model:mode="mode" :itemCount="desktops.length" :modes="['details', 'card']" />

  <Teleport to="#page-context-menu" defer>
    <ResourcesPageContextMenu
      :data="props.data"
      :resourceTypes="['Desktop']"
      :refreshWorkspace="props.refreshWorkspace"
      v-model:mode="mode"
      v-model:sortName="sortName"
      v-model:sortOrder="sortOrder"
    />
  </Teleport>
</template>

<style scoped>
  .no-results {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 4px;
    padding: 48px 16px;
  }

  .titlebar-row,
  section {
    user-select: none;
  }

  section {
    margin: 24px 0 8px 0;
  }
  section:last-of-type {
    padding-bottom: 36px;
  }

  section > div {
    display: flex;
    flex-direction: row;
    flex-wrap: wrap;
    gap: 16px;
  }
</style>
