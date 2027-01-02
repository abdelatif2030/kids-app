// The app's top bar: the way back is at the LEFT in every language (owner, 2027-01-02). An Arabic screen would put it on
// the right, so the bar itself is laid out left to right while its title and tabs keep the screen's own direction.
import 'package:flutter/material.dart';

class RAppBar extends StatelessWidget implements PreferredSizeWidget {
  const RAppBar({super.key, this.title, this.leading, this.actions, this.bottom, this.backgroundColor, this.foregroundColor, this.surfaceTintColor, this.iconTheme, this.elevation, this.centerTitle, this.titleSpacing, this.automaticallyImplyLeading = true});

  final Widget? title;
  final Widget? leading;
  final List<Widget>? actions;
  final PreferredSizeWidget? bottom;
  final Color? backgroundColor;
  final Color? foregroundColor;
  final Color? surfaceTintColor;
  final IconThemeData? iconTheme;
  final double? elevation;
  final bool? centerTitle;
  final double? titleSpacing;
  final bool automaticallyImplyLeading;

  @override
  Size get preferredSize => Size.fromHeight(kToolbarHeight + (bottom?.preferredSize.height ?? 0));

  @override
  Widget build(BuildContext context) {
    final own = Directionality.of(context);
    Widget keep(Widget child) => Directionality(textDirection: own, child: child);
    final tabs = bottom;
    return Directionality(
      textDirection: TextDirection.ltr,
      child: AppBar(
        title: title == null ? null : keep(title!),
        leading: leading,
        actions: actions == null ? null : [for (final a in actions!) keep(a)],
        bottom: tabs == null ? null : PreferredSize(preferredSize: tabs.preferredSize, child: keep(tabs)),
        backgroundColor: backgroundColor,
        foregroundColor: foregroundColor,
        surfaceTintColor: surfaceTintColor,
        iconTheme: iconTheme,
        elevation: elevation,
        centerTitle: centerTitle,
        titleSpacing: titleSpacing,
        automaticallyImplyLeading: automaticallyImplyLeading,
      ),
    );
  }
}
