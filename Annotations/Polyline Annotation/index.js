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

var pdfviewer = new ej.pdfviewer.PdfViewer({
  documentPath: 'https://cdn.syncfusion.com/content/pdf/pdf-succinctly.pdf',
  resourceUrl: 'https://cdn.syncfusion.com/ej2/35.1.41/dist/ej2-pdfviewer-lib',
  isAnnotationToolbarOpen: true,
  isCommandPanelOpen: true
});

pdfviewer.appendTo('#PdfViewer');


// Enable Polyline annotation drawing mode
document.getElementById('TogglePolyLine').addEventListener('click', function () {

  pdfviewer.annotation.setAnnotationMode('Polyline');

});


// Add Polyline annotation programmatically
document.getElementById('AddPolyLine').addEventListener('click', function () {

  pdfviewer.annotation.addAnnotation('Polyline', {
    pageNumber: 1,
    vertexPoints: [
      { x: 100, y: 100 },
      { x: 200, y: 150 },
      { x: 300, y: 100 }
    ],
    strokeColor: '#FF0000',
    thickness: 2,
    opacity: 1,
    author: 'Guest',
    subject: 'Polyline Annotation'
  });

});


// Edit the added Polyline annotation
document.getElementById('EditPolyLine').addEventListener('click', function () {

  var polyline = pdfviewer.annotationCollection.find(
    function (annotation) {
      return annotation.subject === 'Polyline Annotation';
    }
  );

  if (polyline) {

    polyline.strokeColor = '#0000FF';
    polyline.thickness = 5;
    polyline.opacity = 0.5;
    polyline.subject = 'Edited Polyline';

    polyline.vertexPoints = [
      { x: 100, y: 100 },
      { x: 250, y: 200 },
      { x: 400, y: 120 }
    ];

    pdfviewer.annotation.editAnnotation(polyline);
  }

});


// Delete the last annotation from the collection
document.getElementById('DeleteAnnotation').addEventListener('click', function () {

  if (
    pdfviewer.annotationCollection &&
    pdfviewer.annotationCollection.length > 0
  ) {

    pdfviewer.annotation.deleteAnnotationById(
      pdfviewer.annotationCollection[
        pdfviewer.annotationCollection.length - 1
      ].annotationId
    );

  }

});