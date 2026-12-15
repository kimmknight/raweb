<script setup lang="ts">
  import IconButton from '$components/IconButton/IconButton.vue';
  import { more } from '$icons';
  import { useCoreDataStore } from '$stores';
  import { formatFileSize, getResourceSize } from '$utils/resourceSize';
  import { useTranslation } from 'i18next-vue';
  import { computed, inject, nextTick, onMounted, onUnmounted, ref } from 'vue';
  import { resourceGridContextKey } from '../Layout/resourceGridContext';
  import GenericCard from './GenericCard.vue';
  import GenericResourceCardMenu from './GenericResourceCardMenu.vue';

  defineOptions({ inheritAttrs: false });

  const { terminalServerAliases } = useCoreDataStore();
  const { t } = useTranslation();

  type Resource = NonNullable<
    Awaited<ReturnType<typeof import('$utils').getAppsAndDevices>>
  >['resources'][number];

  const { resource, mode = 'card' } = defineProps<{
    resource: Resource;
    mode?: 'card' | 'list' | 'grid' | 'tile' | 'details';
  }>();

  const theme = ref(window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  const updateTheme = () => {
    theme.value = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  };
  onMounted(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    mediaQuery.addEventListener('change', updateTheme);
  });
  onUnmounted(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    mediaQuery.removeEventListener('change', updateTheme);
  });

  const icon = computed(() => {
    const icons = resource.icons.filter((icon) => icon.type === 'png');
    if (icons.length > 0) {
      const url = new URL(icons[0].url.href);
      url.searchParams.set('format', 'png'); // ensure we get the highest quality png icon
      if (theme.value === 'dark') {
        url.searchParams.set('theme', 'dark');
      }
      return url.href;
    }
  });

  const hostname = computed(() => {
    if (resource.hosts.length > 1) {
      return 'Multiple devices';
    }
    return resource.hosts[0]?.name || 'Unknown device';
  });

  async function handleKeyDown(evt: KeyboardEvent, connect: () => void, activate: () => void) {
    // ignore keys pressed inside the card, such as on its menu button
    if (evt.target !== evt.currentTarget) {
      return;
    }

    // activate the menu on context menu or shift+F10 (standard keyboard shortcut for opening context menus)
    if (evt.key === 'ContextMenu' || (evt.key === 'F10' && evt.shiftKey)) {
      activate();
    }

    if (evt.key === 'Enter' || evt.key === ' ') {
      evt.preventDefault();
      activate();
      await nextTick(); // wait for the dialogs to mount
      connect();
    }
  }

  const dateModified = computed(
    () => resource.lastUpdated?.toLocaleString(undefined, { dateStyle: 'short', timeStyle: 'short' }) ?? ''
  );
  const typeLabel = computed(() =>
    resource.type === 'Desktop' ? t('resourceTable.typeDesktop') : t('resourceTable.typeRemoteApp')
  );

  // the size only needs to be measured when the size column is shown (measuring loads the icon image)
  const grid = inject(resourceGridContextKey, undefined);
  const size = computed(() =>
    mode === 'details' && grid?.columns.value.some((column) => column.key === 'size')
      ? formatFileSize(getResourceSize(resource))
      : ''
  );

  function requestWorkspaceRefresh(managementIdentifiers?: string[]) {
    emit('requestWorkspaceRefresh', managementIdentifiers);
  }

  const emit = defineEmits<{
    (e: 'requestWorkspaceRefresh', managementIdentifiers?: string[]): void;
  }>();
</script>

<template>
  <GenericResourceCardMenu
    :resource="resource"
    placement="bottom"
    @requestWorkspaceRefresh="requestWorkspaceRefresh"
  >
    <template #default="{ connect, activate, menuId }">
      <GenericCard
        v-bind="$attrs"
        :mode="mode"
        :icon="icon"
        :title="resource.title"
        :caption="terminalServerAliases[hostname] ?? hostname"
        :details="{
          terminalServer: terminalServerAliases[hostname] ?? hostname,
          dateModified: dateModified,
          type: typeLabel,
          size: size,
        }"
        @click.stop="connect"
        @keydown="(evt: KeyboardEvent) => handleKeyDown(evt, connect, activate)"
        @pointerdown="activate"
        tabIndex="0"
        ref="cardElem"
      >
        <template #menu>
          <div :class="`menu-button mode-${mode}`">
            <IconButton
              v-if="menuId"
              :popovertarget="menuId"
              :tabindex="-1"
              class="actual-menu-button"
              @click.stop
              @keydown.stop
              @pointerdown="activate"
              @contextmenu.prevent
            >
              <span v-swap="more"></span>
            </IconButton>
          </div>
        </template>
      </GenericCard>
    </template>
  </GenericResourceCardMenu>
</template>

<style scoped>
  article {
    appearance: none;
    border: none;
    /* min-width: 240px; */
    padding: 0;
    text-align: left;
    position: relative;

    flex-grow: 0;
    flex-shrink: 0;

    border-radius: var(--wui-control-corner-radius);
    box-sizing: border-box;
    cursor: default;
    box-shadow:
      inset 0 0 0 1px var(--wui-control-stroke-default),
      inset 0 -1px 0 0 var(--wui-control-stroke-secondary-overlay);
    background-color: var(--wui-control-fill-default);
    color: var(--wui-text-primary);
    background-clip: padding-box;
    user-select: none;
    -webkit-user-drag: none;
    transition:
      var(--wui-control-faster-duration) ease background-color,
      var(--wui-control-faster-duration) ease color;

    position: relative;
    overflow: hidden;

    z-index: 0; /* required in Firefox to create a stacking context (chrome and safari do not follow the spec so do not need this) */
  }
  article:hover:not(:has(:where(.menu-button:hover, .menu-button:active))) {
    background-color: var(--wui-control-fill-secondary);
  }
  article:active:not(:has(:where(.menu-button:hover, .menu-button:active))) {
    --wui-control-stroke-secondary-overlay: transparent;
    background-color: var(--wui-control-fill-tertiary);
    color: var(--wui-text-secondary);
  }
  article.disabled {
    background-color: var(--wui-control-fill-disabled);
    color: var(--wui-text-disabled);
  }

  article.mode-list,
  article.mode-tile {
    display: flex;
    flex-direction: row;
    align-items: center;
    gap: 16px;
    height: 66px;
    padding: 16px;
    box-sizing: border-box;
  }

  :where(article.mode-list, article.mode-tile):hover {
    background-color: var(--wui-control-alt-secondary);
  }
  :where(article.mode-list, article.mode-tile):active {
    --wui-control-stroke-secondary-overlay: transparent;
    background-color: var(--wui-control-alt-tertiary);
    color: var(--wui-text-secondary);
  }
  :where(article.mode-list, article.mode-tile).disabled {
    background-color: var(--wui-control-alt-disabled);
    color: var(--wui-text-disabled);
  }

  .banner-background-wrapper {
    position: absolute;
    inset: 0;
    z-index: -1;
  }
  :where(article.mode-card, article.mode-grid) .banner-background-wrapper {
    transform: scale(2.5);
    filter: blur(20px) saturate(1.4);
  }
  :where(article.mode-list, article.mode-tile) .banner-background-wrapper {
    background: var(--wui-card-background-default);
  }
  @media (prefers-color-scheme: dark) {
    :where(article.mode-list, article.mode-tile) .banner-background-wrapper {
      background: none;
    }
  }

  .banner-background {
    background-size: cover;
    position: absolute;
    inset: 0;
    opacity: 0.4;
    transition: var(--wui-control-faster-duration) ease opacity;
  }
  :where(article.mode-list, article.mode-tile) .banner-background {
    display: none;
  }
  button:hover .banner-background {
    opacity: 0.3;
  }
  button:active .banner-background {
    opacity: 0.24;
  }
  @media (prefers-color-scheme: dark) {
    .banner-background {
      opacity: 0.1;
    }
    button:hover .banner-background {
      opacity: 0.17;
    }
    button:active .banner-background {
      opacity: 0.14;
    }
  }

  .bottom-area.mode-card,
  .bottom-area.mode-grid {
    padding: 10px 16px 12px;
    box-sizing: border-box;
    display: flex;
    flex-direction: row;
    align-items: center;
  }
  .bottom-area.mode-grid {
    text-align: center;
  }
  .bottom-area.mode-list,
  .bottom-area.mode-tile {
    flex-grow: 1;
  }

  :where(.bottom-area.mode-card, .bottom-area.mode-grid) .labels {
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 2px;
    width: 100%;
  }
  .bottom-area.mode-grid .labels {
    align-items: center;
  }

  .app-name {
    line-height: 16px !important;
    overflow: hidden;
    text-overflow: ellipsis;
    -webkit-line-clamp: 3;
    line-clamp: 3;
    display: -webkit-box !important;
    -webkit-box-orient: vertical;
    font-weight: 400 !important;
  }

  .labels > *:last-child {
    opacity: 0.5;
    text-overflow: ellipsis;
    white-space: nowrap;
    overflow: hidden;
    font-weight: 300 !important;
  }

  .icon-wrapper.mode-card,
  .icon-wrapper.mode-grid {
    width: 100%;
    height: var(--height);
    display: flex;
    justify-content: center;
    align-items: center;
  }
  .icon-wrapper.mode-card {
    --height: 110px;
    position: relative;
    overflow: hidden;
    border-bottom: 1px solid var(--wui-control-stroke-default);
  }
  .icon-wrapper.mode-grid {
    --height: 60px;
    align-items: flex-end;
    padding-bottom: 6px;
  }

  img {
    object-fit: cover;
    filter: drop-shadow(0 1px 0 var(--wui-surface-stroke-default));
    user-select: none;
    -webkit-user-drag: none;
    filter: drop-shadow(2px 2px 10px rgba(0, 0, 0, 0.08));
  }
  @media (prefers-color-scheme: dark) {
    img {
      filter: drop-shadow(2px 2px 10px rgba(0, 0, 0, 0.16));
    }
  }
  img.withBackground {
    background-color: var(--wui-solid-background-tertiary);
    box-shadow: inset 0 -1px 0 0 var(--wui-surface-stroke-default);
    padding: 10px;
    border-radius: var(--wui-control-corner-radius);
    filter: none;
  }

  :where(.icon-wrapper.mode-card, .icon-wrapper.mode-grid) img {
    width: 42px;
    height: 42px;
  }
  :where(.icon-wrapper.mode-card, .icon-wrapper.mode-grid) img.withBackground {
    width: 32px;
    height: 32px;
  }

  :where(.icon-wrapper.mode-list, .icon-wrapper.mode-tile) img {
    inline-size: 24px;
    block-size: auto;
    flex-shrink: 0;
  }
  :where(.icon-wrapper.mode-list, .icon-wrapper.mode-tile) img.withBackground {
    inline-size: 24px;
  }

  .menu-button.mode-card,
  .menu-button.mode-grid {
    position: absolute !important;
    top: 0;
    right: 0;
    opacity: 0;
  }
  :is(article:hover) .menu-button {
    opacity: 1;
  }
</style>
