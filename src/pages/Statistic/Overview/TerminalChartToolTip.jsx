const getOrCreateTooltip = (chart) => {
  let tooltipEl = chart.canvas.parentNode.querySelector('div.custom-tooltip');

  if (!tooltipEl) {
    tooltipEl = document.createElement('div');
    tooltipEl.classList.add('custom-tooltip');
    tooltipEl.style.background = 'white';
    tooltipEl.style.borderRadius = '6px';
    tooltipEl.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.1)';
    tooltipEl.style.color = '#333';
    tooltipEl.style.opacity = 1;
    tooltipEl.style.pointerEvents = 'none';
    tooltipEl.style.position = 'absolute';
    tooltipEl.style.transform = 'translate(-50%, 0)';
    tooltipEl.style.transition = 'all .1s ease';
    tooltipEl.style.padding = '8px 12px';
    tooltipEl.style.font = '12px sans-serif';
    tooltipEl.style.whiteSpace = 'nowrap';
    tooltipEl.style.zIndex = 1000;

    const table = document.createElement('table');
    table.style.margin = '0px';
    table.style.borderCollapse = 'collapse';

    tooltipEl.appendChild(table);
    chart.canvas.parentNode.appendChild(tooltipEl);
  }

  return tooltipEl;
};

const externalTooltipHandler = (context) => {
  const { chart, tooltip } = context;
  const tooltipEl = getOrCreateTooltip(chart);

  if (tooltip.opacity === 0) {
    tooltipEl.style.opacity = 0;
    return;
  }

  if (tooltip.body) {
    const titleLines = tooltip.title || [];
    const bodyLines = tooltip.body.map(b => b.lines);

    const tableHead = document.createElement('thead');
    titleLines.forEach(title => {
      const tr = document.createElement('tr');
      tr.style.borderWidth = 0;

      const th = document.createElement('th');
      th.style.borderWidth = 0;
      th.style.fontWeight = 'normal';
      th.style.fontSize = '12px';
      th.style.color = '#555';
      th.style.paddingBottom = '6px';
      th.textContent = title;

      tr.appendChild(th);
      tableHead.appendChild(tr);
    });

    const tableBody = document.createElement('tbody');
    bodyLines.forEach((body, i) => {
      const colors = tooltip.labelColors[i];

      const span = document.createElement('span');
      span.style.background = colors.backgroundColor;
      span.style.borderColor = colors.borderColor;
      span.style.borderRadius = '50%';
      span.style.display = 'inline-block';
      span.style.height = '10px';
      span.style.marginRight = '6px';
      span.style.width = '10px';

      const tr = document.createElement('tr');
      tr.style.borderWidth = 0;

      const td = document.createElement('td');
      td.style.borderWidth = 0;
      td.style.fontSize = '13px';
      td.style.color = '#333';
      td.style.display = 'flex';
      td.style.alignItems = 'start';

      td.appendChild(span);
      td.appendChild(document.createTextNode(body));
      tr.appendChild(td);
      tableBody.appendChild(tr);
    });

    const tableRoot = tooltipEl.querySelector('table');
    while (tableRoot.firstChild) {
      tableRoot.firstChild.remove();
    }
    tableRoot.appendChild(tableHead);
    tableRoot.appendChild(tableBody);
  }

  const { offsetLeft: positionX, offsetTop: positionY } = chart.canvas;

  tooltipEl.style.opacity = 1;
  if (positionX + tooltip.caretX - (tooltipEl.offsetWidth || 40) / 2 < tooltipEl.offsetWidth) {
    tooltipEl.style.left = tooltipEl.offsetWidth +'px';
  } else if (positionX + tooltip.caretX + (tooltipEl.offsetWidth || 40) / 2 > chart.width) {
    tooltipEl.style.left = chart.width - 50 + 'px';
  } else {
    tooltipEl.style.left = positionX + tooltip.caretX - (tooltipEl.offsetWidth || 40) / 2 + 'px';
  }
  // Average the tooltip height to better center it vertically
  const tooltipHeight = tooltipEl.offsetHeight || 40; // fallback if not rendered yet
  tooltipEl.style.top = positionY + tooltip.caretY - tooltipHeight / 2 + 'px';
};


export default externalTooltipHandler;