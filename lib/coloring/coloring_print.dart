import 'package:flutter/services.dart';
import 'package:pdf/pdf.dart';
import 'package:pdf/widgets.dart' as pw;
import 'package:printing/printing.dart';

import 'coloring_models.dart';

/// Printing a colouring page: always the ORIGINAL page art (black line art on white), never the mask and never the
/// child's colours. The source is a pure function of (book, page) so a test can pin it.
String coloringPrintSource(ColoringBook book, String page) => book.pageAsset(page);

/// True for an asset path that may be printed: a page image, not a mask and not a banner.
bool isPrintablePageAsset(String asset) => asset.startsWith('assets/coloring/') && !asset.contains('/masks/') && !asset.endsWith('banner.webp') && asset.endsWith('.png');

/// One A4 page holding the original art, centred and scaled to fit, at its own proportions.
Future<Uint8List> buildColoringPrintPdf(String pageAsset, {Future<ByteData> Function(String)? loader, String title = 'Rehlaty colouring page'}) async {
  if (!isPrintablePageAsset(pageAsset)) {
    throw ArgumentError('Only an original colouring page can be printed, got: $pageAsset');
  }
  final data = await (loader ?? rootBundle.load)(pageAsset);
  final image = pw.MemoryImage(data.buffer.asUint8List(data.offsetInBytes, data.lengthInBytes));
  final doc = pw.Document(title: title, author: 'Rehlaty', creator: 'Rehlaty colouring books');
  doc.addPage(pw.Page(
    pageFormat: PdfPageFormat.a4,
    margin: const pw.EdgeInsets.all(14),
    build: (_) => pw.Center(child: pw.Image(image, fit: pw.BoxFit.contain)),
  ));
  return Uint8List.fromList(await doc.save());
}

/// The real print action: opens the system print dialog with the original page. Nothing is uploaded.
Future<void> printColoringPage(ColoringBook book, String page) async {
  final asset = coloringPrintSource(book, page);
  final bytes = await buildColoringPrintPdf(asset, title: book.title);
  await Printing.layoutPdf(name: 'rehlaty-${book.id}-$page.pdf', onLayout: (_) async => bytes, format: PdfPageFormat.a4);
}
