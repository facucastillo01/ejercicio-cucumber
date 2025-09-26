class PrensaHydraulica {
  constructor() {
    this.state = 'IDLE';
    this.log = [];
    this.sensors = { S1: false, S2: false };
  }

  start() {
    if (this.state === 'ESTOP') throw new Error('E-Stop activo');
    if (this.state === 'IDLE') this._setState('AVANCE_RAPIDO');
  }

  triggerSensor(sensor) {
    if (!(sensor in this.sensors)) throw new Error('Sensor inválido');
    this.sensors[sensor] = true;
    this._evaluate();
  }

  clearSensor(sensor) {
    if (!(sensor in this.sensors)) throw new Error('Sensor inválido');
    this.sensors[sensor] = false;
    this._evaluate();
  }

  completePressure() {
    if (this.state !== 'PRESION') throw new Error('No está en presión');
    this._setState('RETORNO_RAPIDO');
  }

  eStop() { this._setState('ESTOP'); }
  resetEStop() {
    if (this.state === 'ESTOP') {
      this._setState('IDLE');
      this.sensors = { S1: false, S2: false };
    }
  }

  _evaluate() {
    if (this.state === 'AVANCE_RAPIDO' && this.sensors.S1) this._setState('AVANCE_LENTO');
    else if (this.state === 'AVANCE_LENTO' && this.sensors.S2) this._setState('PRESION');
    else if (this.state === 'RETORNO_RAPIDO' && !this.sensors.S1 && !this.sensors.S2) this._setState('IDLE');
  }

  _setState(newState) {
    this.state = newState;
    this.log.push(newState);
  }

  getState() { return this.state; }
  getLog() { return [...this.log]; }
}

module.exports = { PrensaHydraulica };
