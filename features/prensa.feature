Feature: Ciclo de Prensa Hidráulica
  Validar secuencia de estados según sensores y E-stop

  Scenario: Ciclo normal
    Given una prensa lista
    When presiono start
    And activo S1
    And activo S2
    And finalizo presión
    And limpio sensores
    Then debe estar en IDLE
    And el log incluye AVANCE_RAPIDO, AVANCE_LENTO, PRESION, RETORNO_RAPIDO, IDLE

  Scenario: E-stop en avance rápido
    Given una prensa lista
    When presiono start
    And activo S1
    And presiono E-stop
    Then el estado es ESTOP
