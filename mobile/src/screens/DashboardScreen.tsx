import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  ScrollView,
  Dimensions,
} from 'react-native';
import {
  Menu,
  ArrowRight,
  ArrowUpRight,
  ArrowDownLeft,
  CreditCard,
  Send,
  Smartphone,
  Users,
  MoreHorizontal,
  Bell,
} from 'lucide-react-native';
import { colors, spacing, borderRadius, fontSize, fontWeight, shadows } from '../config/theme';
import Logo from '../components/Logo';

const { width, height } = Dimensions.get('window');

interface DashboardScreenProps {
  onLogout: () => void;
  userName?: string;
}

interface Transaction {
  id: string;
  title: string;
  description: string;
  amount: number;
  date: string;
  type: 'income' | 'expense';
  avatar: string;
}

const mockTransactions: Transaction[] = [
  {
    id: '1',
    title: 'Burs Ödemesi',
    description: 'Yıldırım Belediyesi',
    amount: 2500,
    date: '31 Mart 2024',
    type: 'income',
    avatar: 'B',
  },
  {
    id: '2',
    title: 'Market Alışverişi',
    description: 'Migros A.Ş.',
    amount: -125.50,
    date: '30 Mart 2024',
    type: 'expense',
    avatar: 'M',
  },
  {
    id: '3',
    title: 'Para Transferi',
    description: 'Ahmet K.',
    amount: -200,
    date: '29 Mart 2024',
    type: 'expense',
    avatar: 'A',
  },
  {
    id: '4',
    title: 'Burs Ödemesi',
    description: 'Yıldırım Belediyesi',
    amount: 2500,
    date: '28 Mart 2024',
    type: 'income',
    avatar: 'B',
  },
];

const DashboardScreen: React.FC<DashboardScreenProps> = ({
  onLogout,
  userName = 'Öğrenci',
}) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const balance = 3079.21;
  const accountNumber = '4871';

  const quickActions = [
    { icon: Send, title: 'Transfer', color: colors.lightBlue },
    { icon: Smartphone, title: 'Fatura\nÖdeme', color: colors.lightBlue },
    { icon: Users, title: 'Kişilere\nGönder', color: colors.lightBlue },
    { icon: MoreHorizontal, title: 'Daha\nFazla', color: colors.lightBlue },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={colors.darkBlue} />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.menuButton}
          onPress={() => setIsMenuOpen(!isMenuOpen)}
        >
          <Menu size={24} color={colors.textPrimary} />
        </TouchableOpacity>
        
        <Text style={styles.accountTitle}>Hesap {accountNumber}</Text>
        
        <TouchableOpacity style={styles.notificationButton}>
          <Bell size={24} color={colors.textPrimary} />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Balance Card */}
        <View style={styles.balanceCard}>
          <View style={styles.balanceContent}>
            <Text style={styles.accountLabel}>Yıldırım Hesabı</Text>
            <View style={styles.balanceRow}>
              <Text style={styles.currencySymbol}>₺</Text>
              <Text style={styles.balanceAmount}>{balance.toLocaleString('tr-TR', { minimumFractionDigits: 2 })}</Text>
            </View>
            <Text style={styles.availableBalance}>Kullanılabilir Bakiye</Text>
            
            {/* Toggle Switch */}
            <TouchableOpacity style={styles.toggleSwitch}>
              <View style={styles.toggleTrack}>
                <View style={styles.toggleThumb} />
              </View>
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.detailsButton}>
              <Text style={styles.detailsText}>Detaylar</Text>
            </TouchableOpacity>
          </View>
          
          {/* Separator */}
          <View style={styles.separator} />
          
          {/* Quick Actions */}
          <View style={styles.quickActionsContainer}>
            {quickActions.map((action, index) => (
              <TouchableOpacity key={index} style={styles.quickAction}>
                <View style={styles.quickActionIcon}>
                  <action.icon size={24} color={action.color} />
                </View>
                <Text style={styles.quickActionText}>{action.title}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Pull Handle */}
        <View style={styles.pullHandle} />

        {/* Transactions Section */}
        <View style={styles.transactionsContainer}>
          <View style={styles.transactionsHeader}>
            <Text style={styles.sectionTitle}>İŞLEMLER</Text>
            <TouchableOpacity>
              <MoreHorizontal size={20} color={colors.textSecondary} />
            </TouchableOpacity>
          </View>
          
          {mockTransactions.map((transaction, index) => (
            <View key={transaction.id}>
              {index > 0 && transaction.date !== mockTransactions[index - 1].date && (
                <Text style={styles.dateHeader}>{transaction.date}</Text>
              )}
              {index === 0 && (
                <Text style={styles.dateHeader}>{transaction.date}</Text>
              )}
              
              <TouchableOpacity style={styles.transactionItem}>
                <View style={styles.transactionAvatar}>
                  <Text style={styles.avatarText}>{transaction.avatar}</Text>
                </View>
                
                <View style={styles.transactionInfo}>
                  <Text style={styles.transactionTitle}>{transaction.title}</Text>
                  <Text style={styles.transactionDescription}>{transaction.description}</Text>
                </View>
                
                <Text style={[
                  styles.transactionAmount,
                  transaction.type === 'income' ? styles.incomeAmount : styles.expenseAmount
                ]}>
                  {transaction.type === 'income' ? '+' : ''} {transaction.amount.toLocaleString('tr-TR', { minimumFractionDigits: 2 })}
                </Text>
              </TouchableOpacity>
              
              {index < mockTransactions.length - 1 && 
               mockTransactions[index + 1].date === transaction.date && (
                <View style={styles.transactionSeparator} />
              )}
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  
  // Header
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    paddingBottom: spacing.lg,
    backgroundColor: colors.darkBlue,
  },
  menuButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  accountTitle: {
    fontSize: fontSize.md,
    fontWeight: fontWeight.medium,
    color: colors.textPrimary,
  },
  notificationButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  
  // Content
  content: {
    flex: 1,
  },
  
  // Balance Card
  balanceCard: {
    backgroundColor: colors.darkBlue,
    paddingHorizontal: spacing.xl,
    paddingBottom: spacing.xl,
  },
  balanceContent: {
    marginBottom: spacing.lg,
  },
  accountLabel: {
    fontSize: fontSize.lg,
    fontWeight: fontWeight.medium,
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  balanceRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginBottom: spacing.xs,
  },
  currencySymbol: {
    fontSize: fontSize.md,
    fontWeight: fontWeight.medium,
    color: colors.textPrimary,
    marginRight: spacing.xs,
  },
  balanceAmount: {
    fontSize: fontSize.xxxl,
    fontWeight: fontWeight.medium,
    color: colors.textPrimary,
  },
  availableBalance: {
    fontSize: fontSize.sm,
    fontWeight: fontWeight.light,
    color: colors.textPrimary,
    marginBottom: spacing.lg,
  },
  toggleSwitch: {
    position: 'absolute',
    right: 0,
    top: 0,
  },
  toggleTrack: {
    width: 42,
    height: 24,
    borderRadius: 12,
    backgroundColor: colors.textPrimary,
    padding: 2,
    justifyContent: 'center',
  },
  toggleThumb: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: colors.lightBlue,
    alignSelf: 'flex-end',
  },
  detailsButton: {
    position: 'absolute',
    right: 0,
    bottom: 0,
  },
  detailsText: {
    fontSize: fontSize.sm,
    fontWeight: fontWeight.medium,
    color: colors.textPrimary,
  },
  
  // Separator
  separator: {
    height: 1,
    backgroundColor: colors.textPrimary + '30',
    marginBottom: spacing.lg,
  },
  
  // Quick Actions
  quickActionsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  quickAction: {
    alignItems: 'center',
    flex: 1,
  },
  quickActionIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: colors.textPrimary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.sm,
  },
  quickActionText: {
    fontSize: fontSize.xs,
    fontWeight: fontWeight.medium,
    color: colors.textPrimary,
    textAlign: 'center',
    lineHeight: 16,
  },
  
  // Pull Handle
  pullHandle: {
    width: 60,
    height: 4,
    backgroundColor: '#D8D8D8',
    borderRadius: 2,
    alignSelf: 'center',
    marginVertical: spacing.md,
  },
  
  // Transactions
  transactionsContainer: {
    backgroundColor: colors.surface,
    borderTopLeftRadius: 40,
    borderTopRightRadius: 40,
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.xl,
    paddingBottom: spacing.xxl,
    minHeight: height * 0.6,
  },
  transactionsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.lg,
  },
  sectionTitle: {
    fontSize: fontSize.md,
    fontWeight: fontWeight.medium,
    color: colors.textDark,
    letterSpacing: 0.64,
  },
  dateHeader: {
    fontSize: fontSize.sm,
    fontWeight: fontWeight.medium,
    color: colors.textDark,
    marginBottom: spacing.md,
    marginTop: spacing.lg,
  },
  transactionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.md,
  },
  transactionAvatar: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#D7DCE4',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  avatarText: {
    fontSize: fontSize.md,
    fontWeight: fontWeight.medium,
    color: colors.textSecondary,
  },
  transactionInfo: {
    flex: 1,
  },
  transactionTitle: {
    fontSize: fontSize.md,
    fontWeight: fontWeight.medium,
    color: colors.lightBlue,
    marginBottom: 2,
  },
  transactionDescription: {
    fontSize: fontSize.sm,
    fontWeight: fontWeight.medium,
    color: colors.textSecondary,
  },
  transactionAmount: {
    fontSize: fontSize.sm,
    fontWeight: fontWeight.medium,
  },
  incomeAmount: {
    color: colors.textDark,
  },
  expenseAmount: {
    color: colors.textDark,
  },
  transactionSeparator: {
    height: 1,
    backgroundColor: colors.textSecondary + '30',
    marginLeft: 42,
  },
});

export default DashboardScreen;