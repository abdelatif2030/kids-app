import 'dart:js_interop';
import 'dart:js_interop_unsafe';
import 'dart:ui_web' as ui_web;

import 'package:flutter/material.dart';

bool get bookViewSupported => true;

int _bookViews = 0;

/// On the web the book is the app's own page (assets/book_stories/index.html) in an iframe of the same origin, opened on one story.
/// The page asks the app to close it with a `book-close` message (its «library» buttons).
class BookView extends StatefulWidget {
  final String storyId;
  final VoidCallback onClose;

  /// The folder of the collection under assets/: `book_stories` (the religious stories) or `book_stories_90` (the new stories).
  final String collection;
  const BookView({super.key, required this.storyId, required this.onClose, this.collection = 'book_stories'});

  @override
  State<BookView> createState() => _BookViewState();
}

class _BookViewState extends State<BookView> {
  late final String _viewType = 'book-view-${_bookViews++}';
  JSFunction? _listener;

  JSObject get _doc => globalContext.getProperty<JSObject>('document'.toJS);

  @override
  void initState() {
    super.initState();
    ui_web.platformViewRegistry.registerViewFactory(_viewType, (int id) {
      final frame = _doc.callMethod<JSObject>('createElement'.toJS, 'iframe'.toJS);
      final base = ui_web.assetManager.getAssetUrl('assets/${widget.collection}/index.html');
      frame.setProperty('src'.toJS, '$base?story=${Uri.encodeQueryComponent(widget.storyId)}'.toJS);
      frame.getProperty<JSObject>('style'.toJS).setProperty('cssText'.toJS, 'width:100%;height:100%;border:0'.toJS);
      frame.callMethod<JSAny?>('setAttribute'.toJS, 'allow'.toJS, 'autoplay; fullscreen'.toJS);
      frame.callMethod<JSAny?>('setAttribute'.toJS, 'title'.toJS, 'book'.toJS);
      return frame;
    });
    _listener = ((JSObject e) {
      final origin = globalContext.getProperty<JSObject>('location'.toJS).getProperty<JSString>('origin'.toJS).toDart;
      if (e.getProperty<JSString>('origin'.toJS).toDart != origin) return;
      final data = e.getProperty<JSAny?>('data'.toJS);
      if (data == null || !data.isA<JSObject>()) return;
      if ((data as JSObject).getProperty<JSAny?>('type'.toJS).dartify() == 'book-close') widget.onClose();
    }).toJS;
    globalContext.callMethod<JSAny?>('addEventListener'.toJS, 'message'.toJS, _listener);
  }

  @override
  void dispose() {
    if (_listener != null) globalContext.callMethod<JSAny?>('removeEventListener'.toJS, 'message'.toJS, _listener);
    super.dispose();
  }

  @override
  Widget build(BuildContext context) => HtmlElementView(viewType: _viewType);
}
