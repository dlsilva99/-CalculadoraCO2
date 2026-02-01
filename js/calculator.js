/*
  js/calculator.js

  Módulo de Cálculos da Calculadora de Emissão de CO₂
  Responsável por:
  - Calcular emissão de CO₂ por modo de transporte
  - Calcular economia entre modos
  - Gerar comparativos de emissão
  - Calcular créditos de carbono necessários
  - Estimar preço de compensação
*/

(function () {
  'use strict';

  /* Constantes internas de fatores de emissão (kg CO₂ por km) */
  const EMISSION_FACTORS = {
    bicycle: 0,        // 0 g/km
    car: 0.192,        // 192 g/km ≈ 0.192 kg/km
    bus: 0.089,        // 89 g/km ≈ 0.089 kg/km
    truck: 0.27        // 270 g/km ≈ 0.27 kg/km
  };

  /* Constante para conversão: 1 tCO₂e (tonelada) = 1000 kg */
  const KG_PER_TONNE = 1000;

  /* Preço médio de crédito de carbono (R$ por tCO₂e) */
  const CARBON_CREDIT_PRICE = 50;

  /* ============================================
     FUNÇÃO PRINCIPAL: CALCULAR EMISSÃO
     ============================================ */

  /**
   * Calcula a emissão de CO₂ em kg para uma distância e modo de transporte
   * @param {number} distanceKm - Distância em quilômetros
   * @param {string} mode - Modo de transporte ('bicycle', 'car', 'bus', 'truck')
   * @returns {number} Emissão em kg CO₂ (arredondado a 3 casas decimais)
   */
  function calculateEmission(distanceKm, mode) {
    var distance = Number(distanceKm);
    if (isNaN(distance) || distance < 0) {
      console.error('Distância inválida:', distanceKm);
      return null;
    }

    // Obtém o fator de emissão (tenta window.AppConfig primeiro, depois fallback)
    var factors = EMISSION_FACTORS;
    if (typeof window.AppConfig !== 'undefined' && window.AppConfig.emissionFactors) {
      factors = window.AppConfig.emissionFactors;
    }

    var factor = factors[mode] !== undefined ? factors[mode] : factors.car;
    var emission = distance * factor;

    // Arredonda a 3 casas decimais
    return parseFloat(emission.toFixed(3));
  }

  /* ============================================
     CÁLCULO DE ECONOMIA
     ============================================ */

  /**
   * Calcula a economia de CO₂ em relação ao carro
   * @param {number} selectedEmission - Emissão do modo selecionado em kg
   * @param {number} carEmission - Emissão de um carro em kg
   * @returns {number} Economia em kg CO₂
   */
  function calculateSavings(selectedEmission, carEmission) {
    if (selectedEmission === null || carEmission === null) {
      return null;
    }

    var savings = carEmission - selectedEmission;
    return parseFloat(savings.toFixed(3));
  }

  /* ============================================
     COMPARATIVOS DE TODOS OS MODOS
     ============================================ */

  /**
   * Calcula a emissão para todos os modos de transporte
   * @param {number} distanceKm - Distância em quilômetros
   * @returns {object} Objeto com emissão para cada modo { car: X, bus: Y, ... }
   */
  function calculateAllModes(distanceKm) {
    var distance = Number(distanceKm);
    if (isNaN(distance) || distance < 0) {
      return null;
    }

    var result = {};
    var modes = ['bicycle', 'car', 'bus', 'truck'];

    modes.forEach(function (mode) {
      result[mode] = calculateEmission(distance, mode);
    });

    return result;
  }

  /* ============================================
     CÁLCULO DE CRÉDITOS DE CARBONO
     ============================================ */

  /**
   * Calcula quantos créditos de carbono são necessários para compensar a emissão
   * @param {number} emissionKg - Emissão em kg CO₂
   * @returns {number} Créditos necessários em tCO₂e (toneladas)
   */
  function calculateCarbonCredits(emissionKg) {
    if (emissionKg === null || isNaN(emissionKg)) {
      return null;
    }

    // Converte de kg para toneladas (1 tCO₂e = 1000 kg)
    var credits = emissionKg / KG_PER_TONNE;

    // Arredonda a 6 casas decimais para precisão
    return parseFloat(credits.toFixed(6));
  }

  /* ============================================
     ESTIMATIVA DE PREÇO
     ============================================ */

  /**
   * Estima o preço em R$ para compensar a emissão via créditos de carbono
   * @param {number} credits - Créditos em tCO₂e
   * @returns {number} Preço estimado em R$
   */
  function estimateCreditPrice(credits) {
    if (credits === null || isNaN(credits)) {
      return null;
    }

    // Multiplica créditos pelo preço por crédito
    var price = credits * CARBON_CREDIT_PRICE;

    // Arredonda a 2 casas decimais para currency
    return parseFloat(price.toFixed(2));
  }

  /* ============================================
     FUNÇÃO AUXILIAR: OBTER CONFIGURAÇÃO
     ============================================ */

  /**
   * Obtém os fatores de emissão (local ou do AppConfig)
   * @returns {object} Objeto com fatores de emissão
   */
  function getEmissionFactors() {
    if (typeof window.AppConfig !== 'undefined' && window.AppConfig.emissionFactors) {
      return window.AppConfig.emissionFactors;
    }
    return EMISSION_FACTORS;
  }

  /* ============================================
     EXPOSIÇÃO DO MÓDULO
     ============================================ */

  // Cria o objeto Calculator global
  window.Calculator = {
    calculateEmission: calculateEmission,
    calculateSavings: calculateSavings,
    calculateAllModes: calculateAllModes,
    calculateCarbonCredits: calculateCarbonCredits,
    estimateCreditPrice: estimateCreditPrice,
    getEmissionFactors: getEmissionFactors
  };

})();