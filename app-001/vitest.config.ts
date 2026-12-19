
import { defineConfig } from "vitest/config";

export default defineConfig({
    test: {
        // Environnement Node.js
        environment: "node",

        // Activer describe, it, expect globalement
        globals: true,

        // Fichiers de tests
        include: [
            "src/**/*.test.ts",
            "src/**/*.spec.ts",
            "tests/**/*.test.ts"
        ],

        // Fichiers à ignorer
        exclude: [
            "node_modules",
            "dist"
        ],

        // Configuration de la couverture
        coverage: {
            provider: "v8",
            reporter: ["text", "html", "lcov"],
            include: ["src/**/*.ts"],
            exclude: [
                "src/**/*.test.ts",
                "src/**/*.spec.ts",
                "src/server.ts"
            ]
        },

        // Réinitialiser les mocks entre les tests
        clearMocks: true,
        restoreMocks: true,

        // Timeout
        testTimeout: 10000
    }
});
