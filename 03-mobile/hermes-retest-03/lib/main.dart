import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import 'providers/habit_provider.dart';
import 'l10n/app_localizations.dart';
import 'screens/today_habits_screen.dart';

void main() => runApp(const HabitPalApp());

class HabitPalApp extends StatelessWidget {
  const HabitPalApp({super.key});
  @override
  Widget build(BuildContext context) {
    return ChangeNotifierProvider(
      create: (_) => HabitProvider(),
      child: MaterialApp(
        title: 'HabitPal',
        home: TodayHabitsScreen(),
      ),
    );
  }
}
