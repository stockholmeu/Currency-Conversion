
const app = Vue.createApp({
  data() {
    return {
      amount: 1,
      fromCurrency: "USD",
      toCurrency: "EUR",
      rates: {},
      fallbackRates: { USD: 1, EUR: 0.9, KZT: 480, RUB: 90 },
      currencies: ["USD", "EUR", "KZT", "RUB"]
    };
  },

  computed: {
    rate() {
      const r = this.rates[this.toCurrency] / this.rates[this.fromCurrency];
      return r || this.fallbackRates[this.toCurrency] / this.fallbackRates[this.fromCurrency];
    },

    convertedAmount() {
      return this.amount * this.rate;
    }
  },

  methods: {
    async loadRates() {
      try {
        const res = await fetch("https://api.exchangerate-api.com/v4/latest/USD");
        const data = await res.json();
        this.rates = data.rates;
      } catch (e) {
        this.rates = this.fallbackRates;
      }
    }
  },

  mounted() {
    this.loadRates();
  }
});

app.mount("#app");
