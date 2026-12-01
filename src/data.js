import resonanceLiberator from "./images/ResonanceLiberator.webp";
import forteCircuit from "./images/ForteCircuit.webp";
import resonanceSkill from "./images/ResonanceSkill.webp";

export const skills = [
    {   num: "01", title: "Resonance Liberation", img:resonanceLiberator,
        text: "Denia's resonance liberation skill allows her to unleash a powerful wave of energy, disrupting enemy formations and creating openings for her allies.",
        more: "Best used when your team is ready to burst the enemy down.",
    },

    {   num: "02", title: "Forte Circuit", img:forteCircuit,
        text: "Denia's forte circuit skill enhances her combat abilities, increasing her speed and agility, allowing her to outmaneuver opponents and strike with precision.",
        more: "Build up the circuit between skills to keep her damage high.",
    },

    {   num: "03", title: "Resonance Skill", img:resonanceSkill,
        text: "Denia's resonance skill allows her to synchronize with her allies, amplifying their abilities and creating a harmonious synergy that can turn the tide of battle.",
        more: "Use it strategically to pull enemies together, control their movement, and deal additional damage during combat.",
    }
];

// Fan-made

export const builds = [
    { name: "Burst Focus", type: "Damage", stats: "Crit Rate, Crit Damage, Attack", notes: "Maximizes burst damage output for quick eliminations." },
    { name: "Steady Combo", type: "Support", stats: "Energy Recharge, HP, Defense", notes: "Enhances team survivability and energy regeneration." },
    { name: "Team Helper", type: "Damage", stats: "Attack, HP, Crit Rate", notes: "A versatile build for various combat scenarios." },
    { name: "Tanky Slacker", type: "Support", stats: "HP, Defense, Energy Recharge", notes: "Focuses on durability and support capabilities." },
];