<div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
  
  <StatCard
    title="Total Balance"
    amount={formatMoney(totalBalance)}
    icon={<Wallet size={22} />}
    iconBg="bg-purple-100"
    iconColor="text-purple-600"
  />

  <StatCard
    title="Total Income"
    amount={formatMoney(totalIncome)}
    icon={<TrendingUp size={22} />}
    iconBg="bg-green-100"
    iconColor="text-green-600"
  />

  <StatCard
    title="Total Expenses"
    amount={formatMoney(totalExpenses)}
    icon={<TrendingDown size={22} />}
    iconBg="bg-pink-100"
    iconColor="text-pink-600"
  />

  <StatCard
    title="Total Savings"
    amount={formatMoney(totalSavings)}
    icon={<PiggyBank size={22} />}
    iconBg="bg-violet-100"
    iconColor="text-violet-600"
  />

</div>