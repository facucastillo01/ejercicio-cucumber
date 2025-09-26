const { Given, When, Then } = require('@cucumber/cucumber');
const { expect } = require('chai');
const { PrensaHydraulica } = require('../../src/prensaHydraulica');

let prensa;

Given('una prensa nueva', function () {
  prensa = new PrensaHydraulica();
});

When('presiono start', function () {
  prensa.start();
});

When('se activa el sensor S1', function () {
  prensa.triggerSensor('S1');
});

When('se activa el sensor S2', function () {
  prensa.triggerSensor('S2');
});

When('completo la presión', function () {
  prensa.completePressure();
});

When('se limpian los sensores', function () {
  prensa.clearSensor('S1');
  prensa.clearSensor('S2');
  // evaluate transition after clearing
  prensa._evaluateTransition && prensa._evaluateTransition();
});

When('presiono E-stop', function () {
  prensa.eStop();
});

When('reseteo el E-stop', function () {
  prensa.resetEStop();
});

Then('el estado final debe ser IDLE', function () {
  expect(prensa.getState()).to.equal('IDLE');
});

Then('el estado debe ser ESTOP', function () {
  expect(prensa.getState()).to.equal('ESTOP');
});

Then('el log debe contener los estados AVANCE_RAPIDO, AVANCE_LENTO, PRESION, RETORNO_RAPIDO, IDLE', function () {
  const states = prensa.getLog().map(e => e.state);
  ['AVANCE_RAPIDO', 'AVANCE_LENTO', 'PRESION', 'RETORNO_RAPIDO', 'IDLE'].forEach(s => {
    expect(states).to.include(s);
  });
});
