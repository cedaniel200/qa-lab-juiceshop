Feature: Accesibilidad de la home
    Scenario: La Home cumple el nivel A
        Given Cesar abre Juice Shop
        When se audita la accesibilidad de la página
        Then el reporte queda guardado
        And no hay violaciones de nivel A