Feature: Resumen Financiero
  Validar cálculos básicos con transacciones

  Scenario: Conjunto mixto de transacciones
    Given tengo transacciones:
      | description | amount | type    |
      | Sueldo     | 6000   | income  |
      | Renta      | 2000   | expense |
      | Freelance  | 1200   | income  |
    When genero el resumen con umbral 1000
    Then el balance debe ser 5200
    And el total debe ser 3
    And el promedio de ingresos debe ser 3600
    And el promedio de gastos debe ser 2000
    And hay 2 transacciones grandes
