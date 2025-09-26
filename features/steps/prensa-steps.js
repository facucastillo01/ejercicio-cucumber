const { Given, When, Then } = require('@cucumber/cucumber');
const { expect } = require('chai');
const { PrensaHydraulica } = require('../../src/prensaHydraulica');

let prensa;

Given('una prensa lista', () => { prensa = new PrensaHydraulica(); });
When('presiono start', () => prensa.start());
When('activo S1', () => prensa.triggerSensor('S1'));
When('activo S2', () => prensa.triggerSensor('S2'));
When('finalizo presión', () => prensa.completePressure());
When('limpio sensores', () => { prensa.clearSensor('S1'); prensa.clearSensor('S2'); });
When('presiono E-stop', () => prensa.eStop());

Then('debe estar en IDLE', () => expect(prensa.getState()).to.equal('IDLE'));
Then('el estado es ESTOP', () => expect(prensa.getState()).to.equal('ESTOP'));
Then('el log incluye AVANCE_RAPIDO, AVANCE_LENTO, PRESION, RETORNO_RAPIDO, IDLE', () => {
  const log = prensa.getLog();
  ['AVANCE_RAPIDO','AVANCE_LENTO','PRESION','RETORNO_RAPIDO','IDLE'].forEach(s => {
    expect(log).to.include(s);
  });
});
