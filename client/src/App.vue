<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { NodeModule, TreeNode, type NodesResponse } from './entities/node'

const nodesApi = new NodeModule()

const nodes = ref<NodesResponse | null>(null)
const isLoading = ref(false)
const error = ref<string | null>(null)


const fetchNodes = async () => {
  nodes.value = await nodesApi.getNodesRoot()
}

onMounted(() => {
  fetchNodes()
})
</script>

<template>
  <main class="page">
    <section class="panel">
      <header class="panel-header">
        <div>
          <h1 class="title">Файловая структура</h1>
        </div>
        <button class="refresh" type="button" @click="fetchNodes" :disabled="isLoading">
          {{ isLoading ? 'Обновление...' : 'Обновить' }}
        </button>
      </header>

      <section class="content">
        <p v-if="isLoading" class="status">Загрузка данных...</p>
        <p v-else-if="error" class="status status-error">Ошибка: {{ error }}</p>

        <div v-else-if="nodes" class="tree-container">
          <TreeNode
            v-for="(node, name) in nodes.root"
            :key="name"
            :name="name"
            :node="node"
            :level="0"
          />
        </div>

        <p v-else class="status">Нет данных для отображения</p>
      </section>
    </section>
  </main>
</template>

<style scoped>
.page {
  min-height: 100vh;
  margin: 0;
  padding: 24px;
  background: radial-gradient(circle at top, #1f2937 0, #020617 55%, #020617 100%);
  display: flex;
  align-items: flex-start;
  justify-content: center;
  box-sizing: border-box;
}

.panel {
  width: 100%;
  max-width: 720px;
  min-height: 90dvh;
  background: rgba(15, 23, 42, 0.95);
  border-radius: 16px;
  box-shadow:
    0 18px 45px rgba(15, 23, 42, 0.9),
    0 0 0 1px rgba(148, 163, 184, 0.2);
  padding: 20px 22px 22px;
  box-sizing: border-box;
  border: 1px solid rgba(148, 163, 184, 0.35);
  backdrop-filter: blur(14px);
  display: flex;
  flex-direction: column;
}

.panel-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding-bottom: 14px;
  border-bottom: 1px solid rgba(51, 65, 85, 0.9);
}

.title {
  margin: 0;
  font-size: 22px;
  font-weight: 600;
  color: #e5e7eb;
}

.subtitle {
  margin: 4px 0 0;
  font-size: 13px;
  color: #9ca3af;
}

.refresh {
  padding: 6px 12px;
  border-radius: 999px;
  border: 1px solid rgba(148, 163, 184, 0.7);
  background: linear-gradient(145deg, #111827, #020617);
  color: #e5e7eb;
  font-size: 13px;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  transition:
    background-color 0.15s ease,
    border-color 0.15s ease,
    transform 0.08s ease,
    box-shadow 0.15s ease;
  box-shadow: 0 6px 18px rgba(15, 23, 42, 0.9);
}

.refresh:hover:not(:disabled) {
  background: linear-gradient(145deg, #1f2937, #020617);
  border-color: #e5e7eb;
  transform: translateY(-1px);
  box-shadow:
    0 10px 22px rgba(15, 23, 42, 0.95),
    0 0 0 1px rgba(148, 163, 184, 0.3);
}

.refresh:disabled {
  opacity: 0.65;
  cursor: default;
}

.content {
  margin-top: 14px;
  padding-top: 4px;
  flex-grow: 1;
  display: flex;
}

.status {
  margin: 8px 0;
  font-size: 14px;
  color: #e5e7eb;
}

.status-error {
  color: #fecaca;
}

.tree-container {
  margin-top: 6px;
  padding: 8px 4px 4px;
  border-radius: 8px;
  flex-grow: 1;
  background: radial-gradient(circle at top left, rgba(30, 64, 175, 0.3), transparent 55%),
    rgba(15, 23, 42, 0.9);
  border: 1px solid rgba(51, 65, 85, 0.9);
}

@media (max-width: 640px) {
  .page {
    padding: 16px;
  }

  .panel {
    padding: 16px 14px 14px;
  }

  .title {
    font-size: 19px;
  }

  .subtitle {
    font-size: 12px;
  }
}
</style>
