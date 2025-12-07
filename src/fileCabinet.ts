import { DurableObject } from "cloudflare:workers";

export class FileCabinet extends DurableObject {
	async getState() {
		const status = await this.ctx.storage.get("status") || "PROCESSING";
		const logs = await this.ctx.storage.get("logs") || [];
		const workflowId = await this.ctx.storage.get("workflowId");
		return { status, logs, workflowId };
	}

	async setWorkflowId(id: string) {
		await this.ctx.storage.put("workflowId", id);
	}

	async updateStatus(newStatus: string, logMessage: string) {
		await this.ctx.storage.put("status", newStatus);
		let logs: string[] = await this.ctx.storage.get("logs") || [];
		logs.push(`${new Date().toISOString()}: ${logMessage}`);
		await this.ctx.storage.put("logs", logs);
	}
}
