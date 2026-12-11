import { bindings, defineConfig, exports, triggers } from "cf/config";

export default defineConfig({
	worker: {
		name: "kageheroes-bot",
		compatibilityDate: "2026-01-01",
		entrypoint: "src/index.js",
		triggers: [
			triggers.scheduled({
				schedule: "*/15 * * * *",
			}),
		],
		env: {
			GAME_SERVER: bindings.text("1,2"),
			GAME_VERSION: bindings.text("2.6.2"),
			GAME_HTTP_PORT: bindings.text("80"),
			TELEGRAM_CHAT_ID: bindings.text("-100xxxxxxxxxx"),
			TELEGRAM_THREAD_ID: bindings.text("1"),
			ACCOUNT_COORDINATOR: bindings.durableObject({
				worker: "kageheroes-bot",
				exportName: "AccountCoordinator",
			}),
		},
		exports: {
			AccountCoordinator: exports.durableObject({
				storage: "sqlite",
			}),
		},
	},
});
