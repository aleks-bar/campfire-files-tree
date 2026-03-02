<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { type ITreeNode } from '../../api/nodeApi'

const props = defineProps<{
  name: string
  node: ITreeNode
  level?: number
}>()

const level = computed<number>(() => props.level ?? 0)
const isFolder = computed<boolean>(() => props.node.type === 'folder')
const isOpen = ref<boolean>(false)
const childredWrapperRef = ref<HTMLElement | null>(null)
const childHeight = ref<number>(0)

const setIsOpen = (newState: boolean) => {
  isOpen.value = newState
}

watch(() => isOpen.value, (open) => {
  if (childredWrapperRef.value) {
    childHeight.value = open ? childredWrapperRef.value.scrollHeight : 0
  }
})
</script>

<template>
  <div class="node">
    <component
      :is="isFolder ? 'button' : 'div'"
      class="node-label"
      :class="{ 'node-label--interactive': isFolder }"
      :style="{ paddingLeft: `${level * 16}px` }"
      @click="isFolder ? setIsOpen(!isOpen) : undefined"
    >
      <span class="icon">
        <span v-if="isFolder">{{isOpen ? '📂' : '📁' }}</span>
        <span v-else>📄</span>
      </span>
      <span>{{ name }}</span>
    </component>

    <div 
      v-if="isFolder && node.children" 
      ref="childredWrapperRef" class="node-children" 
      :style="{
        height: `${childHeight}px`,
        overflow: isOpen ? 'visible' : 'hidden'
      }"
    >
      <TreeNode
        v-for="(child, childName) in node.children"
        :key="childName"
        :name="childName"
        :node="child"
        :level="level + 1"
      />
    </div>
  </div>
</template>

<style scoped>
.node {
  font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  color: #e5e7eb;
}

.node-label {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 4px 8px;
  border-radius: 4px;
  cursor: default;
  transition: background-color 0.15s ease;
  background-color: transparent;
  border: none;
}

.node-label--interactive {
  cursor: pointer;
}

.node-label:hover {
  background-color: rgba(148, 163, 184, 0.25);
}

.icon {
  width: 18px;
  text-align: center;
}

.node-children {
  margin-left: 0;
  transition: height 0.1s ease-in-out;
  will-change: height;
}
</style>

