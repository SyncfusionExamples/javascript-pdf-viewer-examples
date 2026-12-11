// PDF Layer Management Demo - JavaScript ES5

var pdfviewer;
var layers = [];
var selectedIndex = -1;
var selectedNode = null;
var selectedLayer = null;
var events = [];

// --------------------------------------------------
// PDF Viewer Initialization
// --------------------------------------------------

ej.pdfviewer.PdfViewer.Inject(
  ej.pdfviewer.LayerView,
  ej.pdfviewer.LinkAnnotation,
  ej.pdfviewer.BookmarkView,
  ej.pdfviewer.Magnification,
  ej.pdfviewer.ThumbnailView,
  ej.pdfviewer.Toolbar,
  ej.pdfviewer.Navigation,
  ej.pdfviewer.TextSearch,
  ej.pdfviewer.TextSelection,
  ej.pdfviewer.Print,
  ej.pdfviewer.Annotation
);

pdfviewer = new ej.pdfviewer.PdfViewer({

  documentPath: window.location.origin + '/layered-document.pdf',

  resourceUrl:
    'https://cdn.syncfusion.com/ej2/35.2.17/dist/ej2-pdfviewer-lib',

  enableLayerView: true,

  documentLoad: function () {
    refreshLayers();
  },

  layerAdded: function (args) {
    log('Added: ' + (args.layer ? args.layer.name : ''));
    refreshLayers();
  },

  layerRemoved: function (args) {
    log('Removed: ' + (args.layer ? args.layer.name : ''));
    refreshLayers();
  },

  layerMoved: function (args) {
    log(
      'Moved: ' +
      (args.layer ? args.layer.name : '') +
      ' to index ' +
      args.targetIndex
    );

    refreshLayers();
  },

  layerVisibilityChanging: function (args) {

    if (args.layer && args.layer.isLocked) {
      args.cancel = true;

      log(
        'Visibility blocked for locked layer: ' +
        args.layer.name
      );
    }
  },

  layerVisibilityChanged: function (args) {

    log(
      'Visibility: ' +
      (args.layer ? args.layer.name : '') +
      ' = ' +
      args.isVisible
    );

    refreshLayers();
  },

  layerPropertyChanged: function (args) {

    log(
      'Properties changed: ' +
      (args.layer ? args.layer.name : '')
    );

    refreshLayers();
  }
});

pdfviewer.appendTo('#PdfViewer');


// --------------------------------------------------
// Helpers
// --------------------------------------------------

function getLayerModule() {
  return pdfviewer.layerViewModule;
}

function isLayer(node) {
  return node && 'isVisible' in node;
}

function setStatus(message) {
  document.getElementById('status').textContent = message;
}

function getValue(id) {
  return document.getElementById(id).value;
}

function setDisabled(id, disabled) {
  document.getElementById(id).disabled = disabled;
}


// --------------------------------------------------
// Refresh Layers
// --------------------------------------------------

function refreshLayers() {

  var module = getLayerModule();

  layers = module && module.layerCollection
    ? module.layerCollection.slice()
    : [];

  if (selectedIndex >= layers.length) {
    selectedIndex = -1;
  }

  if (selectedIndex >= 0) {
    selectLayer(selectedIndex);
  } else {
    selectedNode = null;
    selectedLayer = null;
    updateProperties();
  }

  renderLayers();

  setStatus(
    layers.length + ' top-level layer nodes available.'
  );
}


// --------------------------------------------------
// Render Layer List
// --------------------------------------------------

function renderLayers() {

  var container = document.getElementById('layerList');

  container.innerHTML = '';

  if (!layers.length) {

    var empty = document.createElement('div');

    empty.className = 'hint';
    empty.style.padding = '12px';

    empty.textContent =
      'No layers found. Load a PDF containing optional content groups.';

    container.appendChild(empty);
  }

  for (var i = 0; i < layers.length; i++) {

    (function (index) {

      var item = layers[index];

      var row = document.createElement('div');

      row.className =
        'layer-row' +
        (selectedIndex === index ? ' active' : '');

      if (isLayer(item)) {

        var checkbox = document.createElement('input');

        checkbox.type = 'checkbox';
        checkbox.checked = item.isVisible;
        checkbox.disabled = item.isLocked;

        checkbox.setAttribute(
          'aria-label',
          'Toggle layer visibility'
        );

        checkbox.onclick = function (event) {
          event.stopPropagation();
        };

        checkbox.onchange = function (event) {
          toggleVisibility(item, event.target.checked);
        };

        row.appendChild(checkbox);

      } else {

        var folder = document.createElement('span');

        folder.textContent = '📁';

        row.appendChild(folder);
      }

      var name = document.createElement('span');

      name.className = 'layer-name';
      name.textContent = item.name;

      row.appendChild(name);

      var badge = document.createElement('span');

      badge.className = 'badge';
      badge.textContent = isLayer(item) ? 'Layer' : 'Group';

      row.appendChild(badge);

      row.onclick = function () {
        selectLayer(index);
        renderLayers();
      };

      container.appendChild(row);

    })(i);
  }

  setDisabled('clearLayers', !layers.length);
}


// --------------------------------------------------
// Select Layer
// --------------------------------------------------

function selectLayer(index) {

  selectedIndex = index;
  selectedNode = layers[index] || null;

  selectedLayer =
    selectedNode && isLayer(selectedNode)
      ? selectedNode
      : null;

  updateProperties();
}


// --------------------------------------------------
// Update Properties UI
// --------------------------------------------------

function updateProperties() {

  document.getElementById('editName').value =
    selectedNode ? selectedNode.name : '';

  document.getElementById('editVisible').checked =
    selectedLayer ? selectedLayer.isVisible : true;

  document.getElementById('editLocked').checked =
    selectedLayer ? selectedLayer.isLocked : false;

  document.getElementById('editPrintState').value =
    selectedLayer && selectedLayer.printState != null
      ? selectedLayer.printState
      : 'AlwaysPrint';

  setDisabled('editName', !selectedNode);
  setDisabled('editVisible', !selectedLayer);
  setDisabled('editLocked', !selectedLayer);
  setDisabled('editPrintState', !selectedLayer);

  setDisabled('applyProperties', !selectedLayer);
  setDisabled('moveToTop', !selectedLayer);
  setDisabled('removeLayer', !selectedNode);
  setDisabled('removeContent', !selectedNode);
  setDisabled('addFreeText', !selectedLayer);
}


// --------------------------------------------------
// Add Layer
// --------------------------------------------------

function addLayer() {

  var name = getValue('newName').trim();

  if (!selectedNode || !name) {
    setStatus('Select a parent and enter a valid name.');
    return;
  }

  getLayerModule().addLayer(
    selectedNode,
    name,
    true
  );

  refreshLayers();
}


// --------------------------------------------------
// Add Group
// --------------------------------------------------

function addGroup() {

  var name = getValue('newName').trim();

  if (!selectedNode || !name) {
    setStatus('Select a parent and enter a valid name.');
    return;
  }

  getLayerModule().addGroup(
    selectedNode,
    name
  );

  refreshLayers();
}


// --------------------------------------------------
// Toggle Visibility
// --------------------------------------------------

function toggleVisibility(node, checked) {

  node.isVisible = checked;

  getLayerModule().edit(node);

  refreshLayers();
}


// --------------------------------------------------
// Apply Properties
// --------------------------------------------------

function applyProperties() {

  if (!selectedLayer) {
    return;
  }

  var name = getValue('editName').trim();

  if (!name) {
    return;
  }

  selectedLayer.name = name;

  selectedLayer.isVisible =
    document.getElementById('editVisible').checked;

  selectedLayer.isLocked =
    document.getElementById('editLocked').checked;

  selectedLayer.printState =
    getValue('editPrintState');

  getLayerModule().edit(selectedLayer);

  refreshLayers();
}


// --------------------------------------------------
// Move Layer
// --------------------------------------------------

function moveToTop() {

  if (!selectedLayer) {
    return;
  }

  getLayerModule().move(selectedLayer, 0);

  refreshLayers();
}


// --------------------------------------------------
// Remove Layer
// --------------------------------------------------

function removeSelected(removeContent) {

  if (!selectedNode) {
    return;
  }

  getLayerModule().remove(
    selectedNode,
    removeContent
  );

  selectedIndex = -1;
  selectedNode = null;
  selectedLayer = null;

  refreshLayers();
}


// --------------------------------------------------
// Clear Layers
// --------------------------------------------------

function clearLayers() {

  if (!window.confirm(
    'Remove all layers from this document?'
  )) {
    return;
  }

  getLayerModule().clear();

  selectedIndex = -1;
  selectedNode = null;
  selectedLayer = null;

  refreshLayers();
}


// --------------------------------------------------
// Add FreeText Annotation
// --------------------------------------------------

function addFreeText() {

  if (!selectedLayer) {
    return;
  }

  pdfviewer.annotation.addAnnotation('FreeText', {

    offset: {
      x: 100,
      y: 100
    },

    width: 230,
    height: 60,
    pageNumber: 0,

    defaultText:
      'Layer-based FreeText annotation',

    layer: selectedLayer
  });

  log('FreeText added to ' + selectedLayer.name);
}


// --------------------------------------------------
// Download PDF
// --------------------------------------------------

function downloadPdf() {
  pdfviewer.download();
}


// --------------------------------------------------
// Event Logging
// --------------------------------------------------

function log(message) {

  events.unshift(
    new Date().toLocaleTimeString() +
    ' | ' +
    message
  );

  events = events.slice(0, 30);

  renderEvents();
}

function renderEvents() {

  var container = document.getElementById('eventLog');

  container.innerHTML = '';

  if (!events.length) {
    container.textContent = 'Waiting for layer events...';
    return;
  }

  for (var i = 0; i < events.length; i++) {

    var item = document.createElement('div');

    item.className = 'event';
    item.textContent = events[i];

    container.appendChild(item);
  }
}


// --------------------------------------------------
// Button Event Handlers
// --------------------------------------------------

document.getElementById('refreshLayers').onclick =
  refreshLayers;

document.getElementById('addLayer').onclick =
  addLayer;

document.getElementById('addGroup').onclick =
  addGroup;

document.getElementById('applyProperties').onclick =
  applyProperties;

document.getElementById('moveToTop').onclick =
  moveToTop;

document.getElementById('removeLayer').onclick =
  function () {
    removeSelected(false);
  };

document.getElementById('removeContent').onclick =
  function () {
    removeSelected(true);
  };

document.getElementById('clearLayers').onclick =
  clearLayers;

document.getElementById('addFreeText').onclick =
  addFreeText;

document.getElementById('downloadPdf').onclick =
  downloadPdf;

document.getElementById('clearEvents').onclick =
  function () {
    events = [];
    renderEvents();
  };