export const knowledgeBase = {
    vaccines: {
        bcg: {
            name: "BCG (Bacillus Calmette-Guérin)",
            protects: "Protects against severe forms of tuberculosis (TB).",
            when: "Given once at birth or as early as possible till one year of age.",
            side_effects: "A small sore may appear at the injection site, which heals naturally leaving a small scar."
        },
        hepatitisb: {
            name: "Hepatitis B Vaccine",
            protects: "Protects the liver from Hepatitis B infection.",
            when: "At birth, and then part of Pentavalent at 6, 10, and 14 weeks.",
            side_effects: "Slight redness or soreness at the site."
        },
        opv: {
            name: "OPV (Oral Polio Vaccine)",
            protects: "Prevents paralysis caused by poliovirus.",
            when: "Given at birth, 6, 10, and 14 weeks, then booster at 16–24 months.",
            side_effects: "Very safe; given as oral drops."
        },
        pentavalent: {
            name: "Pentavalent Vaccine",
            protects: "Protects against Diphtheria, Pertussis, Tetanus, Hepatitis B, and Hib.",
            when: "3 doses at 6, 10, and 14 weeks.",
            side_effects: "Mild fever, swelling, or irritability for 1–2 days."
        },
        mr: {
            name: "MR (Measles & Rubella)",
            protects: "Prevents Measles and Rubella.",
            when: "First dose at 9–12 months, second dose at 16–24 months.",
            side_effects: "Occasional mild fever or rash 7–10 days after."
        }
    },

    // 💬 AI-like Logic
    intelligence: {
        context: {},

        detectIntent(input) {
            const text = input.toLowerCase();

            if (text.includes("schedule") || text.includes("kab") || text.includes("time"))
                return "schedule";
            if (text.includes("side") || text.includes("effect") || text.includes("reaction"))
                return "side_effect";
            if (text.includes("pain") || text.includes("dard"))
                return "pain";
            if (text.includes("bcg")) return "bcg";
            if (text.includes("hepatitis")) return "hepatitisb";
            if (text.includes("opv")) return "opv";
            if (text.includes("penta")) return "pentavalent";
            if (text.includes("measles") || text.includes("mr")) return "mr";
            if (text.includes("hi") || text.includes("hello") || text.includes("namaste"))
                return "greeting";
            if (text.includes("thanks") || text.includes("thank") || text.includes("dhanyavad"))
                return "thanks";
            if (text.match(/\d+\s*(month|months|mahine|saal|year|years)/))
                return "age_query";

            return "unknown";
        },

        getResponse(intent, userInput) {
            switch (intent) {
                case "greeting":
                    return "Hi there 👋! I’m NeoVaccineMate — your child’s vaccine guide. How old is your child?";
                case "thanks":
                    return "You’re most welcome 😊. Always here to help you and your little one!";
                case "schedule":
                    return "🗓️ General schedule:\n• Birth: BCG, OPV, Hepatitis B\n• 6/10/14 weeks: Pentavalent + OPV\n• 9–12 months: MR Vaccine\n• 16–24 months: Booster doses";
                case "side_effect":
                    return "Mild fever, soreness, or tiredness for 1–2 days is normal. Serious reactions are extremely rare ❤️.";
                case "pain":
                    return "You can place a cool, clean cloth on the injection site and comfort the baby with cuddles or feeding ❤️.";
                case "age_query":
                    return this.getAgeBasedResponse(userInput);
                case "bcg":
                case "hepatitisb":
                case "opv":
                case "pentavalent":
                case "mr":
                    const v = knowledgeBase.vaccines[intent];
                    return `💉 *${v.name}*\n🛡️ ${v.protects}\n🕒 ${v.when}\n⚠️ ${v.side_effects}`;
                default:
                    return "Hmm 🤔 could you please rephrase? Try asking ‘When is OPV given?’ or ‘Vaccines for 2-year-old?’";
            }
        },

        getAgeBasedResponse(input) {
            const text = input.toLowerCase();
            const age = this.extractAge(text);

            if (!age) return "Could you please tell me your child’s exact age — like '3 months' or '4 years'?";

            if (age.unit === "months") {
                if (age.value < 2)
                    return "For newborns under 2 months: BCG, Hepatitis B (birth dose), and OPV are given.";
                if (age.value <= 6)
                    return "At 6–10–14 weeks: Pentavalent + OPV doses are important.";
                if (age.value <= 12)
                    return "At around 9–12 months: MR (Measles Rubella) vaccine is due.";
            }

            if (age.unit === "years") {
                if (age.value === 1)
                    return "At 16–24 months: MR 2nd dose and DPT booster are given.";
                if (age.value === 2)
                    return "At 2 years: Check for any missed boosters or MR 2nd dose.";
                if (age.value === 3)
                    return "At 3 years: Usually no routine vaccines unless catch-up doses were missed.";
                if (age.value === 4)
                    return "At 4 years: DTP booster, OPV booster, and possibly Typhoid or Influenza depending on your doctor’s advice.";
                if (age.value >= 5)
                    return "After 5 years: Usually a DTP booster at 5 years and check-up for school entry immunization.";
            }

            return "Please consult your pediatrician for a personalized schedule. I can also tell you about specific vaccines if you’d like 💉.";
        },

        extractAge(text) {
            const match = text.match(/(\d+)\s*(month|months|mahine|year|years|saal)/);
            if (!match) return null;
            const value = parseInt(match[1]);
            const unit = match[2].includes("month") || match[2].includes("mahine") ? "months" : "years";
            return { value, unit };
        }
    }
};
