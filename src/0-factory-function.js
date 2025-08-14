const bankAccountFactory = (startBalance) => {
  let balance = startBalance;
  return {
    checkBalance: () => {
      if (balance === undefined) {
        return (balance = 0);
      }
      return balance;
    },
    add: (amount) => {
      balance += amount;
      console.log(`$${amount} added.`);
    },
    subtract: (amount) => {
      balance -= amount;
      console.log(`$${amount} subtracted.`);
    },
  };
};

module.exports = {
  bankAccountFactory,
};
