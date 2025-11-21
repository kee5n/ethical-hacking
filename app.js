// TAHTLIKULT HALVAD NÄITED – ÕPILASTE LABI JAOKS
demoUsers


const { createApp } = Vue;

createApp({
  data() {
    return {
      currentPage: "login",
      username: "",
      password: "",
      message: "",
      loggedInUser: null,
      users: demoUsers,
      feedbackText: "",
      lastFeedback: "<b>Tere tulemast!</b> See on näidis.",
    };
  },
  computed: {
    messageColor() {
      return this.message === "Tere, admin!" ||
        this.message === "Sisselogimine õnnestus."
        ? "green"
        : "red";
    },
    storedToken() {
      return window.localStorage.getItem("demo_token") || "(puudub)";
    }
  },
  methods: {
    navClass(page) {
      const base =
        "px-3 py-1 text-xs rounded border transition-colors";
      if (this.currentPage === page) {
        return base + " bg-blue-600 text-white border-blue-600";
      }
      return base + " bg-white text-slate-700 border-slate-300 hover:bg-slate-100";
    },
    login() {
      // HOIATUS: see on TAHTLIKULT pealiskaudne & ebaturvaline
      if (
        this.username === HARDCODED_ADMIN_USER &&
        this.password === HARDCODED_ADMIN_PASS
      ) {
        this.message = "Tere, admin!";
        this.loggedInUser = demoUsers[0];
      } else {
        // „Lihtne“ login – leiab esimese kasutaja, kelle andmed klapivad
        const found = this.users.find(
          (u) =>
            u.username === this.username &&
            u.password === this.password
        );

        if (found) {
          this.message = "Sisselogimine õnnestus.";
          this.loggedInUser = found;
        } else {
          this.message = "Vale kasutajanimi või parool.";
          this.loggedInUser = null;
        }
      }

      // Salvestame „tokeni“ localStorage’isse – halb praktika
      if (this.loggedInUser) {
        window.localStorage.setItem("demo_token");
        console.log("Salvestasin localStorage demo_token:");
        // Liigume profiili lehele
        this.currentPage = "profile";
      }
    },

    logout() {
      this.loggedInUser = null;
      this.username = "";
      this.password = "";
      this.message = "";
      window.localStorage.removeItem("demo_token");
      this.currentPage = "login";
    },
    submitFeedback() {
      // TAHTLIK VIGA: salvestame toorandmed ja renderdame v-html abil
      this.lastFeedback = this.feedbackText;
      this.feedbackText = "";
    }
  },
  
}).mount("#app");
