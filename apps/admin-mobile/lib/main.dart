import 'package:flutter/material.dart';

void main() => runApp(const RiwaqAdminApp());

class RiwaqAdminApp extends StatelessWidget {
  const RiwaqAdminApp({super.key});

  static const forest = Color(0xFF153D32);
  static const gold = Color(0xFFC6A66A);
  static const cream = Color(0xFFF3EBDD);

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'رِواق | الإدارة',
      debugShowCheckedModeBanner: false,
      theme: ThemeData(
        colorScheme: ColorScheme.fromSeed(seedColor: forest),
        scaffoldBackgroundColor: const Color(0xFFFBF9F4),
        appBarTheme: const AppBarTheme(
          backgroundColor: forest,
          foregroundColor: Colors.white,
          centerTitle: false,
        ),
        useMaterial3: true,
      ),
      home: const Directionality(
        textDirection: TextDirection.rtl,
        child: DashboardPage(),
      ),
    );
  }
}

class DashboardPage extends StatelessWidget {
  const DashboardPage({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: const Text('رِواق'),
        actions: const [Padding(
          padding: EdgeInsets.symmetric(horizontal: 16),
          child: Icon(Icons.notifications_none),
        )],
      ),
      body: ListView(
        padding: const EdgeInsets.all(18),
        children: [
          const Text('مرحبًا بك في إدارة رِواق',
            style: TextStyle(fontSize: 23, fontWeight: FontWeight.bold)),
          const SizedBox(height: 6),
          const Text('ملخص نشاط المتجر سيظهر هنا بعد ربط الـ API.',
            style: TextStyle(color: Colors.black54)),
          const SizedBox(height: 22),
          const Wrap(
            spacing: 12, runSpacing: 12,
            children: [
              _DashboardTile(title: 'الطلبات الجديدة', value: '—', icon: Icons.shopping_bag_outlined),
              _DashboardTile(title: 'المنتجات', value: '—', icon: Icons.chair_outlined),
              _DashboardTile(title: 'المبيعات', value: '—', icon: Icons.payments_outlined),
              _DashboardTile(title: 'المخزون', value: '—', icon: Icons.inventory_2_outlined),
            ],
          ),
          const SizedBox(height: 28),
          const Text('الإدارة السريعة', style: TextStyle(fontSize: 19, fontWeight: FontWeight.bold)),
          const SizedBox(height: 12),
          for (final item in [
            ('إدارة المنتجات', Icons.category_outlined),
            ('متابعة الطلبات', Icons.receipt_long_outlined),
            ('المخزون', Icons.warehouse_outlined),
            ('إعدادات المتجر', Icons.settings_outlined),
          ])
            Card(
              child: ListTile(
                leading: Icon(item.$2, color: const Color(0xFF153D32)),
                title: Text(item.$1),
                trailing: const Icon(Icons.chevron_left),
                onTap: () => ScaffoldMessenger.of(context).showSnackBar(
                  const SnackBar(content: Text('سيتم تفعيل هذه الشاشة في مرحلة ربط الإدارة.')),
                ),
              ),
            ),
        ],
      ),
    );
  }
}

class _DashboardTile extends StatelessWidget {
  final String title;
  final String value;
  final IconData icon;
  const _DashboardTile({required this.title, required this.value, required this.icon});

  @override
  Widget build(BuildContext context) => SizedBox(
    width: 160,
    child: Card(
      child: Padding(
        padding: const EdgeInsets.all(16),
        child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
          Icon(icon, color: const Color(0xFF153D32), size: 27),
          const SizedBox(height: 12),
          Text(value, style: const TextStyle(fontSize: 25, fontWeight: FontWeight.bold)),
          Text(title, style: const TextStyle(fontSize: 13)),
        ]),
      ),
    ),
  );
}
