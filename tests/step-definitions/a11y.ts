import { Then, When } from "@cucumber/cucumber";
import AxeBuilder from "@axe-core/playwright";
import { expect } from "@playwright/test";
import { mkdirSync, writeFileSync } from "node:fs";
import { ScreenplayWorld } from "../screenplay/cucumber/screenplay_world";

When('se audita la accesibilidad de la página', async function (this:ScreenplayWorld) {
    this.auditoria = await new AxeBuilder({ page: this.page })
    // tags disponibles: wcag2a · wcag2aa · wcag2aaa  (+ wcag21aa, wcag22aa por versión)
    .withTags(['wcag2a', 'wcag2aa'])
    .analyze()
})

Then('el reporte queda guardado', async function (this:ScreenplayWorld) {
    mkdirSync('reports', { recursive: true })
    writeFileSync('reports/a11y.json', JSON.stringify(this.auditoria!.violations, null, 2))

    console.log(`\n${this.auditoria!.violations.length} violaciones`)
    for (const v of this.auditoria!.violations) {
        console.log(`[${v.impact}] ${v.id} — ${v.nodes.length} nodos`)
    }
})

Then('no hay violaciones de nivel A', async function (this:ScreenplayWorld) {
    const nivelA = this.auditoria!.violations.filter((v) => v.tags.includes('wcag2a'))
    expect(nivelA).toHaveLength(0)
})