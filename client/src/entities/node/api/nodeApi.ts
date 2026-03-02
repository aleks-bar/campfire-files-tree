import { BASE_API_URL } from "../../../shared/api";

export type NodeType = 'file' | 'folder'

export interface ITreeNode {
  type: NodeType
  children?: Record<string, ITreeNode>
}

export interface NodesResponse {
  root: Record<string, ITreeNode>
}

export default class NodeModule {
  #basePath = `${BASE_API_URL}/nodes`

  async getNodesRoot(): Promise<NodesResponse | null> {
    try {
      const response = await fetch(this.#basePath)
      if (!response.ok) throw Error()
      return await response.json() as NodesResponse
    } catch {
      return null
    }
  }
}