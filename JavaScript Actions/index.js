ej.pdfviewer.PdfViewer.Inject(
  ej.pdfviewer.Toolbar,
  ej.pdfviewer.Magnification,
  ej.pdfviewer.Navigation,
  ej.pdfviewer.Annotation,
  ej.pdfviewer.LinkAnnotation,
  ej.pdfviewer.BookmarkView,
  ej.pdfviewer.ThumbnailView,
  ej.pdfviewer.Print,
  ej.pdfviewer.TextSelection,
  ej.pdfviewer.TextSearch,
  ej.pdfviewer.FormFields,
  ej.pdfviewer.FormDesigner,
  ej.pdfviewer.PageOrganizer
);

var viewer = new ej.pdfviewer.PdfViewer({
  documentPath: 'https://cdn.syncfusion.com/content/pdf/pdf-succinctly.pdf',
  resourceUrl: 'https://cdn.syncfusion.com/ej2/35.1.41/dist/ej2-pdfviewer-lib'
});

viewer.appendTo('#PdfViewer');


// Add textbox fields with formatting actions
document.getElementById('addFormatTextboxFields').addEventListener('click', function () {

  // Number Format Textbox
  var numberField = {
    name: 'NumberField',
    bounds: { X: 146, Y: 200, Width: 200, Height: 24 },
    pageNumber: 1,
    fontSize: 10,
    color: 'black',
    fontFamily: 'Helvetica',
    backgroundColor: '#daeaf7ff',
    borderColor: '#303030',
    alignment: 'Left',
    isReadOnly: false,
    visibility: 'visible',
    isRequired: false,
    isPrint: true,
    tooltip: 'Amount',
    thickness: 1,
    actions: {
      format: {
        script: 'AFNumber_Format(2, 0, 0, 0, "$", true)'
      }
    }
  };

  viewer.formDesignerModule.addFormField('Textbox', numberField);


  // Percentage Format Textbox
  var percentField = {
    name: 'PercentField',
    bounds: { X: 146, Y: 300, Width: 200, Height: 24 },
    pageNumber: 1,
    fontSize: 10,
    color: 'black',
    fontFamily: 'Helvetica',
    backgroundColor: '#daeaf7ff',
    borderColor: '#303030',
    alignment: 'Left',
    isReadOnly: false,
    visibility: 'visible',
    isRequired: false,
    isPrint: true,
    tooltip: 'Percentage field',
    thickness: 1,
    actions: {
      format: {
        script: 'AFPercent_Format(2, 0)'
      }
    }
  };

  viewer.formDesignerModule.addFormField('Textbox', percentField);


  // Special Format Textbox
  var specialField = {
    name: 'SpecialField',
    bounds: { X: 146, Y: 400, Width: 200, Height: 24 },
    pageNumber: 1,
    fontSize: 10,
    color: 'black',
    fontFamily: 'Helvetica',
    backgroundColor: '#daeaf7ff',
    borderColor: '#303030',
    alignment: 'Left',
    isReadOnly: false,
    visibility: 'visible',
    isRequired: false,
    isPrint: true,
    tooltip: 'Special format',
    thickness: 1,
    actions: {
      format: {
        script: 'AFSpecial_Format(0)'
      }
    }
  };

  viewer.formDesignerModule.addFormField('Textbox', specialField);


  // Custom Mask Format Textbox
  var maskField = {
    name: 'MaskField',
    bounds: { X: 146, Y: 500, Width: 200, Height: 24 },
    pageNumber: 1,
    fontSize: 10,
    color: 'black',
    fontFamily: 'Helvetica',
    backgroundColor: '#daeaf7ff',
    borderColor: '#303030',
    alignment: 'Left',
    isReadOnly: false,
    visibility: 'visible',
    isRequired: false,
    isPrint: true,
    tooltip: 'Mask Field',
    thickness: 1,
    actions: {
      keyPressed: {
        script: 'AFSpecial_KeystrokeEx("AAA-9999")'
      }
    }
  };

  viewer.formDesignerModule.addFormField('Textbox', maskField);

});


// Add dropdown fields with formatting actions
document.getElementById('addFormatDropDownFields').addEventListener('click', function () {

  // Number Format Dropdown
  var numberFormatDropDown = {
    name: 'NumberFormatDropDown',
    bounds: { X: 446, Y: 200, Width: 200, Height: 24 },
    pageNumber: 1,
    fontSize: 10,
    color: 'black',
    fontFamily: 'Helvetica',
    backgroundColor: '#daeaf7ff',
    borderColor: '#303030',
    alignment: 'Left',
    isReadOnly: false,
    visibility: 'visible',
    isRequired: false,
    isPrint: true,
    tooltip: 'Number Format',
    thickness: 1,
    options: [
      { itemName: '1', itemValue: '1' },
      { itemName: '11', itemValue: '11' }
    ],
    actions: {
      format: {
        script: 'AFNumber_Format(2, 0, 0, 0, "", true)'
      },
      keyPressed: {
        script: 'AFNumber_Keystroke(2, 0, 0, 0, "", true)'
      }
    }
  };

  viewer.formDesignerModule.addFormField('DropDown', numberFormatDropDown);


  // Percentage Format Dropdown
  var percentageFormatDropDown = {
    name: 'PercentageFormatDropDown',
    bounds: { X: 446, Y: 300, Width: 200, Height: 24 },
    pageNumber: 1,
    fontSize: 10,
    color: 'black',
    fontFamily: 'Helvetica',
    backgroundColor: '#daeaf7ff',
    borderColor: '#303030',
    alignment: 'Left',
    isReadOnly: false,
    visibility: 'visible',
    isRequired: false,
    isPrint: true,
    tooltip: 'Percentage Format',
    thickness: 1,
    options: [
      { itemName: '1', itemValue: '1' },
      { itemName: '11', itemValue: '11' }
    ],
    actions: {
      format: {
        script: 'AFPercent_Format(2, 0)'
      },
      keyPressed: {
        script: 'AFPercent_Keystroke(2, 0)'
      }
    }
  };

  viewer.formDesignerModule.addFormField('DropDown', percentageFormatDropDown);


  // Special Format Dropdown
  var specialFormatDropDown = {
    name: 'SpecialFormatDropDown',
    bounds: { X: 446, Y: 400, Width: 200, Height: 24 },
    pageNumber: 1,
    fontSize: 10,
    color: 'black',
    fontFamily: 'Helvetica',
    backgroundColor: '#daeaf7ff',
    borderColor: '#303030',
    alignment: 'Left',
    isReadOnly: false,
    visibility: 'visible',
    isRequired: false,
    isPrint: true,
    tooltip: 'Special Format',
    thickness: 1,
    options: [
      { itemName: '12345', itemValue: '12345' },
      { itemName: '67890', itemValue: '67890' }
    ],
    actions: {
      format: {
        script: 'AFSpecial_Format(0)'
      }
    }
  };

  viewer.formDesignerModule.addFormField('DropDown', specialFormatDropDown);


  // Custom Mask Format Dropdown
  var customMaskDropDown = {
    name: 'CustomMaskDropDown',
    bounds: { X: 446, Y: 500, Width: 200, Height: 24 },
    pageNumber: 1,
    fontSize: 10,
    color: 'black',
    fontFamily: 'Helvetica',
    backgroundColor: '#daeaf7ff',
    borderColor: '#303030',
    alignment: 'Left',
    isReadOnly: false,
    visibility: 'visible',
    isRequired: false,
    isPrint: true,
    tooltip: 'Custom Mask Format (AAA-9999)',
    thickness: 1,
    options: [
      { itemName: 'ABC-1234', itemValue: 'ABC-1234' },
      { itemName: 'XYZ-5678', itemValue: 'XYZ-5678' }
    ],
    actions: {
      keyPressed: {
        script: 'AFSpecial_KeystrokeEx("AAA-9999")'
      }
    }
  };

  viewer.formDesignerModule.addFormField('DropDown', customMaskDropDown);

});