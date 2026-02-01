/*
  js/ul.js

  Módulo de UI (User Interface)
  Responsável por:
  - Mostrar/ocultar elementos
  - Renderizar seções de resultados, comparação e créditos
  - Gerenciar estado de carregamento
  - Scroll automático para resultados
*/

(function () {
  'use strict';

  const UI = {
    /* ============================================
       GERENCIAMENTO DE VISIBILIDADE
       ============================================ */

    showElement: function (elementId) {
      var el = document.getElementById(elementId);
      if (el) {
        el.classList.remove('hidden');
        el.setAttribute('aria-hidden', 'false');
      }
    },

    hideElement: function (elementId) {
      var el = document.getElementById(elementId);
      if (el) {
        el.classList.add('hidden');
        el.setAttribute('aria-hidden', 'true');
      }
    },

    /* ============================================
       GERENCIAMENTO DE CARREGAMENTO
       ============================================ */

    showLoading: function (button) {
      if (!button) return;
      button.disabled = true;
      button.textContent = 'Calculando...';
      button.classList.add('loading');
    },

    hideLoading: function (button) {
      if (!button) return;
      button.disabled = false;
      button.textContent = 'Calcular Emissão';
      button.classList.remove('loading');
    },

    /* ============================================
       RENDERIZAÇÃO DE RESULTADOS
       ============================================ */

    renderResults: function (data) {
      if (!data || !data.emission) return '';

      var savingsHtml = '';
      if (data.savings !== null && data.mode !== 'car') {
        savingsHtml = '<p class="savings"><strong>Economia:</strong> ' + data.savings + ' kg CO₂ comparado a carro</p>';
      }

      return '<div class="result-block">' +
        '<h3>Emissão de CO₂</h3>' +
        '<p class="emission-value">' + data.emission.toFixed(2) + ' kg CO₂</p>' +
        '<p class="route-info"><strong>Rota:</strong> ' + data.origin + ' → ' + data.destination + '</p>' +
        '<p class="distance-info"><strong>Distância:</strong> ' + data.distance.toFixed(1) + ' km</p>' +
        '<p class="mode-info"><strong>Modo:</strong> ' + data.mode + '</p>' +
        savingsHtml +
        '</div>';
    },

    renderComparison: function (allModes, selectedMode) {
      if (!allModes || typeof allModes !== 'object') return '';

      var html = '<div class="comparison-block"><h3>Comparativo de Emissão por Modo</h3>';
      html += '<table class="comparison-table"><thead><tr><th>Modo</th><th>Emissão (kg)</th><th>Economia vs Carro</th></tr></thead><tbody>';

      var carEmission = allModes.car || 0;

      for (var mode in allModes) {
        if (allModes.hasOwnProperty(mode)) {
          var emission = allModes[mode];
          var savings = carEmission - emission;
          var rowClass = mode === selectedMode ? 'selected' : '';

          html += '<tr class="' + rowClass + '">' +
            '<td>' + mode + '</td>' +
            '<td>' + emission.toFixed(2) + '</td>' +
            '<td>' + (savings >= 0 ? '-' : '+') + ' ' + Math.abs(savings).toFixed(2) + '</td>' +
            '</tr>';
        }
      }

      html += '</tbody></table></div>';
      return html;
    },

    renderCarbonCredits: function (data) {
      if (!data || !data.credits) return '';

      return '<div class="credits-block">' +
        '<h3>Créditos de Carbono</h3>' +
        '<p><strong>Créditos necessários:</strong> ' + data.credits.toFixed(3) + ' tCO₂e</p>' +
        '<p><strong>Preço estimado:</strong> R$ ' + data.price.toFixed(2) + '</p>' +
        '<p class="credits-info">Um crédito de carbono (tCO₂e) representa uma tonelada de CO₂ evitada ou removida da atmosfera. ' +
        'Você pode compensar sua emissão investindo em projetos de sustentabilidade.</p>' +
        '<a href="#" class="btn-credits">Explorar Projetos de Compensação</a>' +
        '</div>';
    },

    /* ============================================
       NAVEGAÇÃO E SCROLL
       ============================================ */

    scrollToElement: function (elementId) {
      var el = document.getElementById(elementId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  // Expõe o módulo UI globalmente
  window.UI = UI;

})();
