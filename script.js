// Complete 118 Elements Periodic Table Data
const periodicTable = {
    elements: [
        // Period 1
         { number: 1, symbol: 'H', name: 'Hydrogen', mass: 1.008, config: '1s¹', category: 'nonmetal', row: 1, col: 1 },
        { number: 2, symbol: 'He', name: 'Helium', mass: 4.003, config: '1s²', category: 'noble-gas', row: 1, col: 18 },

        // Period 2
        { number: 3, symbol: 'Li', name: 'Lithium', mass: 6.941, config: '[He] 2s¹', category: 'alkali', row: 2, col: 1 },
        { number: 4, symbol: 'Be', name: 'Beryllium', mass: 9.012, config: '[He] 2s²', category: 'alkaline', row: 2, col: 2 },
        { number: 5, symbol: 'B', name: 'Boron', mass: 10.81, config: '[He] 2s² 2p¹', category: 'metalloid', row: 2, col: 13 },
        { number: 6, symbol: 'C', name: 'Carbon', mass: 12.01, config: '[He] 2s² 2p²', category: 'nonmetal', row: 2, col: 14 },
        { number: 7, symbol: 'N', name: 'Nitrogen', mass: 14.01, config: '[He] 2s² 2p³', category: 'nonmetal', row: 2, col: 15 },
        { number: 8, symbol: 'O', name: 'Oxygen', mass: 16.00, config: '[He] 2s² 2p⁴', category: 'nonmetal', row: 2, col: 16 },
        { number: 9, symbol: 'F', name: 'Fluorine', mass: 19.00, config: '[He] 2s² 2p⁵', category: 'halogen', row: 2, col: 17 },
        { number: 10, symbol: 'Ne', name: 'Neon', mass: 20.18, config: '[He] 2s² 2p⁶', category: 'noble-gas', row: 2, col: 18 },

        // Period 3
        { number: 11, symbol: 'Na', name: 'Sodium', mass: 22.99, config: '[Ne] 3s¹', category: 'alkali', row: 3, col: 1 },
        { number: 12, symbol: 'Mg', name: 'Magnesium', mass: 24.31, config: '[Ne] 3s²', category: 'alkaline', row: 3, col: 2 },
        { number: 13, symbol: 'Al', name: 'Aluminum', mass: 26.98, config: '[Ne] 3s² 3p¹', category: 'post-transition', row: 3, col: 13 },
        { number: 14, symbol: 'Si', name: 'Silicon', mass: 28.09, config: '[Ne] 3s² 3p²', category: 'metalloid', row: 3, col: 14 },
        { number: 15, symbol: 'P', name: 'Phosphorus', mass: 30.97, config: '[Ne] 3s² 3p³', category: 'nonmetal', row: 3, col: 15 },
        { number: 16, symbol: 'S', name: 'Sulfur', mass: 32.07, config: '[Ne] 3s² 3p⁴', category: 'nonmetal', row: 3, col: 16 },
        { number: 17, symbol: 'Cl', name: 'Chlorine', mass: 35.45, config: '[Ne] 3s² 3p⁵', category: 'halogen', row: 3, col: 17 },
        { number: 18, symbol: 'Ar', name: 'Argon', mass: 39.95, config: '[Ne] 3s² 3p⁶', category: 'noble-gas', row: 3, col: 18 },

        // Period 4
        { number: 19, symbol: 'K', name: 'Potassium', mass: 39.10, config: '[Ar] 4s¹', category: 'alkali', row: 4, col: 1 },
        { number: 20, symbol: 'Ca', name: 'Calcium', mass: 40.08, config: '[Ar] 4s²', category: 'alkaline', row: 4, col: 2 },
        { number: 21, symbol: 'Sc', name: 'Scandium', mass: 44.96, config: '[Ar] 3d¹ 4s²', category: 'transition', row: 4, col: 3 },
        { number: 22, symbol: 'Ti', name: 'Titanium', mass: 47.87, config: '[Ar] 3d² 4s²', category: 'transition', row: 4, col: 4 },
        { number: 23, symbol: 'V', name: 'Vanadium', mass: 50.94, config: '[Ar] 3d³ 4s²', category: 'transition', row: 4, col: 5 },
        { number: 24, symbol: 'Cr', name: 'Chromium', mass: 52.00, config: '[Ar] 3d⁵ 4s¹', category: 'transition', row: 4, col: 6 },
        { number: 25, symbol: 'Mn', name: 'Manganese', mass: 54.94, config: '[Ar] 3d⁵ 4s²', category: 'transition', row: 4, col: 7 },
        { number: 26, symbol: 'Fe', name: 'Iron', mass: 55.85, config: '[Ar] 3d⁶ 4s²', category: 'transition', row: 4, col: 8 },
        { number: 27, symbol: 'Co', name: 'Cobalt', mass: 58.93, config: '[Ar] 3d⁷ 4s²', category: 'transition', row: 4, col: 9 },
        { number: 28, symbol: 'Ni', name: 'Nickel', mass: 58.69, config: '[Ar] 3d⁸ 4s²', category: 'transition', row: 4, col: 10 },
        { number: 29, symbol: 'Cu', name: 'Copper', mass: 63.55, config: '[Ar] 3d¹⁰ 4s¹', category: 'transition', row: 4, col: 11 },
        { number: 30, symbol: 'Zn', name: 'Zinc', mass: 65.38, config: '[Ar] 3d¹⁰ 4s²', category: 'transition', row: 4, col: 12 },
        { number: 31, symbol: 'Ga', name: 'Gallium', mass: 69.72, config: '[Ar] 3d¹⁰ 4s² 4p¹', category: 'post-transition', row: 4, col: 13 },
        { number: 32, symbol: 'Ge', name: 'Germanium', mass: 72.63, config: '[Ar] 3d¹⁰ 4s² 4p²', category: 'metalloid', row: 4, col: 14 },
        { number: 33, symbol: 'As', name: 'Arsenic', mass: 74.92, config: '[Ar] 3d¹⁰ 4s² 4p³', category: 'metalloid', row: 4, col: 15 },
        { number: 34, symbol: 'Se', name: 'Selenium', mass: 78.97, config: '[Ar] 3d¹⁰ 4s² 4p⁴', category: 'nonmetal', row: 4, col: 16 },
        { number: 35, symbol: 'Br', name: 'Bromine', mass: 79.90, config: '[Ar] 3d¹⁰ 4s² 4p⁵', category: 'halogen', row: 4, col: 17 },
        { number: 36, symbol: 'Kr', name: 'Krypton', mass: 83.80, config: '[Ar] 3d¹⁰ 4s² 4p⁶', category: 'noble-gas', row: 4, col: 18 },

        // Period 5
        { number: 37, symbol: 'Rb', name: 'Rubidium', mass: 85.47, config: '[Kr] 5s¹', category: 'alkali', row: 5, col: 1 },
        { number: 38, symbol: 'Sr', name: 'Strontium', mass: 87.62, config: '[Kr] 5s²', category: 'alkaline', row: 5, col: 2 },
        { number: 39, symbol: 'Y', name: 'Yttrium', mass: 88.91, config: '[Kr] 4d¹ 5s²', category: 'transition', row: 5, col: 3 },
        { number: 40, symbol: 'Zr', name: 'Zirconium', mass: 91.22, config: '[Kr] 4d² 5s²', category: 'transition', row: 5, col: 4 },
        { number: 41, symbol: 'Nb', name: 'Niobium', mass: 92.91, config: '[Kr] 4d⁴ 5s¹', category: 'transition', row: 5, col: 5 },
        { number: 42, symbol: 'Mo', name: 'Molybdenum', mass: 95.95, config: '[Kr] 4d⁵ 5s¹', category: 'transition', row: 5, col: 6 },
        { number: 43, symbol: 'Tc', name: 'Technetium', mass: 98.91, config: '[Kr] 4d⁵ 5s²', category: 'transition', row: 5, col: 7 },
        { number: 44, symbol: 'Ru', name: 'Ruthenium', mass: 101.07, config: '[Kr] 4d⁷ 5s¹', category: 'transition', row: 5, col: 8 },
        { number: 45, symbol: 'Rh', name: 'Rhodium', mass: 102.91, config: '[Kr] 4d⁸ 5s¹', category: 'transition', row: 5, col: 9 },
        { number: 46, symbol: 'Pd', name: 'Palladium', mass: 106.42, config: '[Kr] 4d¹⁰', category: 'transition', row: 5, col: 10 },
        { number: 47, symbol: 'Ag', name: 'Silver', mass: 107.87, config: '[Kr] 4d¹⁰ 5s¹', category: 'transition', row: 5, col: 11 },
        { number: 48, symbol: 'Cd', name: 'Cadmium', mass: 112.41, config: '[Kr] 4d¹⁰ 5s²', category: 'transition', row: 5, col: 12 },
        { number: 49, symbol: 'In', name: 'Indium', mass: 114.82, config: '[Kr] 4d¹⁰ 5s² 5p¹', category: 'post-transition', row: 5, col: 13 },
        { number: 50, symbol: 'Sn', name: 'Tin', mass: 118.71, config: '[Kr] 4d¹⁰ 5s² 5p²', category: 'post-transition', row: 5, col: 14 },
        { number: 51, symbol: 'Sb', name: 'Antimony', mass: 121.76, config: '[Kr] 4d¹⁰ 5s² 5p³', category: 'metalloid', row: 5, col: 15 },
        { number: 52, symbol: 'Te', name: 'Tellurium', mass: 127.60, config: '[Kr] 4d¹⁰ 5s² 5p⁴', category: 'metalloid', row: 5, col: 16 },
        { number: 53, symbol: 'I', name: 'Iodine', mass: 126.90, config: '[Kr] 4d¹⁰ 5s² 5p⁵', category: 'halogen', row: 5, col: 17 },
        { number: 54, symbol: 'Xe', name: 'Xenon', mass: 131.29, config: '[Kr] 4d¹⁰ 5s² 5p⁶', category: 'noble-gas', row: 5, col: 18 },

        // Period 6
        { number: 55, symbol: 'Cs', name: 'Cesium', mass: 132.91, config: '[Xe] 6s¹', category: 'alkali', row: 6, col: 1 },
        { number: 56, symbol: 'Ba', name: 'Barium', mass: 137.33, config: '[Xe] 6s²', category: 'alkaline', row: 6, col: 2 },
        { number: 57, symbol: 'La', name: 'Lanthanum', mass: 138.91, config: '[Xe] 5d¹ 6s²', category: 'lanthanide', row: 8, col: 3 },
        { number: 58, symbol: 'Ce', name: 'Cerium', mass: 140.12, config: '[Xe] 4f¹ 5d¹ 6s²', category: 'lanthanide', row: 8, col: 4 },
        { number: 59, symbol: 'Pr', name: 'Praseodymium', mass: 140.91, config: '[Xe] 4f³ 6s²', category: 'lanthanide', row: 8, col: 5 },
        { number: 60, symbol: 'Nd', name: 'Neodymium', mass: 144.24, config: '[Xe] 4f⁴ 6s²', category: 'lanthanide', row: 8, col: 6 },
        { number: 61, symbol: 'Pm', name: 'Promethium', mass: 145.00, config: '[Xe] 4f⁵ 6s²', category: 'lanthanide', row: 8, col: 7 },
        { number: 62, symbol: 'Sm', name: 'Samarium', mass: 150.36, config: '[Xe] 4f⁶ 6s²', category: 'lanthanide', row: 8, col: 8 },
        { number: 63, symbol: 'Eu', name: 'Europium', mass: 151.96, config: '[Xe] 4f⁷ 6s²', category: 'lanthanide', row: 8, col: 9 },
        { number: 64, symbol: 'Gd', name: 'Gadolinium', mass: 157.25, config: '[Xe] 4f⁷ 5d¹ 6s²', category: 'lanthanide', row: 8, col: 10 },
        { number: 65, symbol: 'Tb', name: 'Terbium', mass: 158.93, config: '[Xe] 4f⁹ 6s²', category: 'lanthanide', row: 8, col: 11 },
        { number: 66, symbol: 'Dy', name: 'Dysprosium', mass: 162.50, config: '[Xe] 4f¹⁰ 6s²', category: 'lanthanide', row: 8, col: 12 },
        { number: 67, symbol: 'Ho', name: 'Holmium', mass: 164.93, config: '[Xe] 4f¹¹ 6s²', category: 'lanthanide', row: 8, col: 13 },
        { number: 68, symbol: 'Er', name: 'Erbium', mass: 167.26, config: '[Xe] 4f¹² 6s²', category: 'lanthanide', row: 8, col: 14 },
        { number: 69, symbol: 'Tm', name: 'Thulium', mass: 168.93, config: '[Xe] 4f¹³ 6s²', category: 'lanthanide', row: 8, col: 15 },
        { number: 70, symbol: 'Yb', name: 'Ytterbium', mass: 173.05, config: '[Xe] 4f¹⁴ 6s²', category: 'lanthanide', row: 8, col: 16 },
        { number: 71, symbol: 'Lu', name: 'Lutetium', mass: 174.97, config: '[Xe] 4f¹⁴ 5d¹ 6s²', category: 'lanthanide', row: 8, col: 17 },
        { number: 72, symbol: 'Hf', name: 'Hafnium', mass: 178.49, config: '[Xe] 4f¹⁴ 5d² 6s²', category: 'transition', row: 6, col: 4 },
        { number: 73, symbol: 'Ta', name: 'Tantalum', mass: 180.95, config: '[Xe] 4f¹⁴ 5d³ 6s²', category: 'transition', row: 6, col: 5 },
        { number: 74, symbol: 'W', name: 'Tungsten', mass: 183.84, config: '[Xe] 4f¹⁴ 5d⁴ 6s²', category: 'transition', row: 6, col: 6 },
        { number: 75, symbol: 'Re', name: 'Rhenium', mass: 186.21, config: '[Xe] 4f¹⁴ 5d⁵ 6s²', category: 'transition', row: 6, col: 7 },
        { number: 76, symbol: 'Os', name: 'Osmium', mass: 190.23, config: '[Xe] 4f¹⁴ 5d⁶ 6s²', category: 'transition', row: 6, col: 8 },
        { number: 77, symbol: 'Ir', name: 'Iridium', mass: 192.22, config: '[Xe] 4f¹⁴ 5d⁷ 6s²', category: 'transition', row: 6, col: 9 },
        { number: 78, symbol: 'Pt', name: 'Platinum', mass: 195.08, config: '[Xe] 4f¹⁴ 5d⁹ 6s¹', category: 'transition', row: 6, col: 10 },
        { number: 79, symbol: 'Au', name: 'Gold', mass: 196.97, config: '[Xe] 4f¹⁴ 5d¹⁰ 6s¹', category: 'transition', row: 6, col: 11 },
        { number: 80, symbol: 'Hg', name: 'Mercury', mass: 200.59, config: '[Xe] 4f¹⁴ 5d¹⁰ 6s²', category: 'transition', row: 6, col: 12 },
        { number: 81, symbol: 'Tl', name: 'Thallium', mass: 204.38, config: '[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p¹', category: 'post-transition', row: 6, col: 13 },
        { number: 82, symbol: 'Pb', name: 'Lead', mass: 207.2, config: '[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p²', category: 'post-transition', row: 6, col: 14 },
        { number: 83, symbol: 'Bi', name: 'Bismuth', mass: 208.98, config: '[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p³', category: 'post-transition', row: 6, col: 15 },
        { number: 84, symbol: 'Po', name: 'Polonium', mass: 209.98, config: '[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p⁴', category: 'metalloid', row: 6, col: 16 },
        { number: 85, symbol: 'At', name: 'Astatine', mass: 210.00, config: '[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p⁵', category: 'halogen', row: 6, col: 17 },
        { number: 86, symbol: 'Rn', name: 'Radon', mass: 222.00, config: '[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p⁶', category: 'noble-gas', row: 6, col: 18 },

        // Period 7
        { number: 87, symbol: 'Fr', name: 'Francium', mass: 223.00, config: '[Rn] 7s¹', category: 'alkali', row: 7, col: 1 },
        { number: 88, symbol: 'Ra', name: 'Radium', mass: 226.00, config: '[Rn] 7s²', category: 'alkaline', row: 7, col: 2 },
        { number: 89, symbol: 'Ac', name: 'Actinium', mass: 227.00, config: '[Rn] 6d¹ 7s²', category: 'actinide', row: 9, col: 3 },
        { number: 90, symbol: 'Th', name: 'Thorium', mass: 232.04, config: '[Rn] 6d² 7s²', category: 'actinide', row: 9, col: 4 },
        { number: 91, symbol: 'Pa', name: 'Protactinium', mass: 231.04, config: '[Rn] 5f² 6d¹ 7s²', category: 'actinide', row: 9, col: 5 },
        { number: 92, symbol: 'U', name: 'Uranium', mass: 238.03, config: '[Rn] 5f³ 6d¹ 7s²', category: 'actinide', row: 9, col: 6 },
        { number: 93, symbol: 'Np', name: 'Neptunium', mass: 237.05, config: '[Rn] 5f⁴ 6d¹ 7s²', category: 'actinide', row: 9, col: 7 },
        { number: 94, symbol: 'Pu', name: 'Plutonium', mass: 244.06, config: '[Rn] 5f⁶ 7s²', category: 'actinide', row: 9, col: 8 },
        { number: 95, symbol: 'Am', name: 'Americium', mass: 243.06, config: '[Rn] 5f⁷ 7s²', category: 'actinide', row: 9, col: 9 },
        { number: 96, symbol: 'Cm', name: 'Curium', mass: 247.07, config: '[Rn] 5f⁷ 6d¹ 7s²', category: 'actinide', row: 9, col: 10 },
        { number: 97, symbol: 'Bk', name: 'Berkelium', mass: 247.07, config: '[Rn] 5f⁹ 7s²', category: 'actinide', row: 9, col: 11 },
        { number: 98, symbol: 'Cf', name: 'Californium', mass: 251.08, config: '[Rn] 5f¹⁰ 7s²', category: 'actinide', row: 9, col: 12 },
        { number: 99, symbol: 'Es', name: 'Einsteinium', mass: 252.08, config: '[Rn] 5f¹¹ 7s²', category: 'actinide', row: 9, col: 13 },
        { number: 100, symbol: 'Fm', name: 'Fermium', mass: 257.10, config: '[Rn] 5f¹² 7s²', category: 'actinide', row: 9, col: 14 },
        { number: 101, symbol: 'Md', name: 'Mendelevium', mass: 258.10, config: '[Rn] 5f¹³ 7s²', category: 'actinide', row: 9, col: 15 },
        { number: 102, symbol: 'No', name: 'Nobelium', mass: 259.10, config: '[Rn] 5f¹⁴ 7s²', category: 'actinide', row: 9, col: 16 },
        { number: 103, symbol: 'Lr', name: 'Lawrencium', mass: 262.11, config: '[Rn] 5f¹⁴ 7s² 7p¹', category: 'actinide', row: 9, col: 17 },
        { number: 104, symbol: 'Rf', name: 'Rutherfordium', mass: 267.12, config: '[Rn] 5f¹⁴ 6d² 7s²', category: 'transition', row: 7, col: 4 },
        { number: 105, symbol: 'Db', name: 'Dubnium', mass: 268.13, config: '[Rn] 5f¹⁴ 6d³ 7s²', category: 'transition', row: 7, col: 5 },
        { number: 106, symbol: 'Sg', name: 'Seaborgium', mass: 269.13, config: '[Rn] 5f¹⁴ 6d⁴ 7s²', category: 'transition', row: 7, col: 6 },
        { number: 107, symbol: 'Bh', name: 'Bohrium', mass: 270.13, config: '[Rn] 5f¹⁴ 6d⁵ 7s²', category: 'transition', row: 7, col: 7 },
        { number: 108, symbol: 'Hs', name: 'Hassium', mass: 269.13, config: '[Rn] 5f¹⁴ 6d⁶ 7s²', category: 'transition', row: 7, col: 8 },
        { number: 109, symbol: 'Mt', name: 'Meitnerium', mass: 278.16, config: '[Rn] 5f¹⁴ 6d⁷ 7s²', category: 'transition', row: 7, col: 9 },
        { number: 110, symbol: 'Ds', name: 'Darmstadtium', mass: 281.16, config: '[Rn] 5f¹⁴ 6d⁸ 7s²', category: 'transition', row: 7, col: 10 },
        { number: 111, symbol: 'Rg', name: 'Roentgenium', mass: 282.17, config: '[Rn] 5f¹⁴ 6d⁹ 7s²', category: 'transition', row: 7, col: 11 },
        { number: 112, symbol: 'Cn', name: 'Copernicium', mass: 285.17, config: '[Rn] 5f¹⁴ 6d¹⁰ 7s²', category: 'transition', row: 7, col: 12 },
        { number: 113, symbol: 'Nh', name: 'Nihonium', mass: 286.18, config: '[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p¹', category: 'post-transition', row: 7, col: 13 },
        { number: 114, symbol: 'Fl', name: 'Flerovium', mass: 289.19, config: '[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p²', category: 'post-transition', row: 7, col: 14 },
        { number: 115, symbol: 'Mc', name: 'Moscovium', mass: 290.19, config: '[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p³', category: 'post-transition', row: 7, col: 15 },
        { number: 116, symbol: 'Lv', name: 'Livermorium', mass: 293.20, config: '[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p⁴', category: 'post-transition', row: 7, col: 16 },
        { number: 117, symbol: 'Ts', name: 'Tennessine', mass: 294.21, config: '[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p⁵', category: 'halogen', row: 7, col: 17 },
        { number: 118, symbol: 'Og', name: 'Oganesson', mass: 294.21, config: '[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p⁶', category: 'noble-gas', row: 7, col: 18 }
    ],

    selectedElement: null,

    init() {
        this.selectedElement = this.elements[0];
    },

    render(containerId) {
        const container = document.getElementById(containerId);
        if (!container) return;
        
        container.innerHTML = '';
        const grid = Array(9).fill().map(() => Array(18).fill(null));
        
        this.elements.forEach(element => {
            if (element.row <= 9 && element.col <= 18) {
                grid[element.row - 1][element.col - 1] = element;
            }
        });
        
        grid.forEach(row => {
            row.forEach(cell => {
                const div = document.createElement('div');
                if (cell) {
                    div.className = `element-cell ${cell.category}`;
                    div.innerHTML = `
                        <div class="element-number">${cell.number}</div>
                        <div class="element-symbol">${cell.symbol}</div>
                    `;
                    div.title = `${cell.name} (${cell.number})`;
                    div.onclick = () => this.selectElement(cell);
                } else {
                    div.className = 'element-cell';
                    div.style.visibility = 'hidden';
                }
                container.appendChild(div);
            });
        });
    },

    selectElement(element) {
        this.selectedElement = element;
        simulationManager.currentElement = element;
        simulationManager.updateElementDetails(element);
        simulationManager.setupElectronCloud(element);
        simulationManager.setupBohrModel(element);
        simulationManager.updateElectronConfig(element);
    }
};

// Simulation Manager
const simulationManager = {
    electronCloudScene: null,
    bohrScene: null,
    electronCloudCamera: null,
    bohrCamera: null,
    electronCloudRenderer: null,
    bohrRenderer: null,
    valenceElectronsVisible: true,
    currentElement: null,
    electronCloudSpeed: 0.005,
    bohrSpeed: 0.02,
    electronCloudPaused: false,
    bohrPaused: false,

    updateElementDetails(element) {
        document.getElementById('detailElementNumber').textContent = element.number;
        document.getElementById('detailElementSymbol').textContent = element.symbol;
        document.getElementById('detailElementName').textContent = element.name;
        document.getElementById('detailElementMass').textContent = element.mass;
    },

    changeElectronCloudSpeed(action) {
        if (action === 'slower') {
            this.electronCloudSpeed = Math.max(0.001, this.electronCloudSpeed * 0.5);
            this.electronCloudPaused = false;
        } else if (action === 'faster') {
            this.electronCloudSpeed = Math.min(0.02, this.electronCloudSpeed * 2);
            this.electronCloudPaused = false;
        } else if (action === 'pause') {
            this.electronCloudPaused = !this.electronCloudPaused;
        }
    },

    changeBohrSpeed(action) {
        if (action === 'slower') {
            this.bohrSpeed = Math.max(0.005, this.bohrSpeed * 0.5);
            this.bohrPaused = false;
            // Update all electron speeds
            if (this.bohrScene) {
                this.bohrScene.children.forEach(child => {
                    if (child.userData && child.userData.speed !== undefined) {
                        child.userData.speed = this.bohrSpeed;
                    }
                });
            }
        } else if (action === 'faster') {
            this.bohrSpeed = Math.min(0.08, this.bohrSpeed * 2);
            this.bohrPaused = false;
            // Update all electron speeds
            if (this.bohrScene) {
                this.bohrScene.children.forEach(child => {
                    if (child.userData && child.userData.speed !== undefined) {
                        child.userData.speed = this.bohrSpeed;
                    }
                });
            }
        } else if (action === 'pause') {
            this.bohrPaused = !this.bohrPaused;
        }
    },

    setupElectronCloud(element, options = {}) {
        const canvasId = options.canvasId || 'electronCloudCanvas';
        const valenceToggleId = options.valenceToggleId || 'valenceElectronToggle';
        const canvas = document.getElementById(canvasId);
        if (!canvas) return;

        if (this.electronCloudRenderer) {
            this.electronCloudRenderer.dispose();
        }

        this.electronCloudScene = new THREE.Scene();
        this.electronCloudScene.background = new THREE.Color(0xffffff);
        
        this.electronCloudCamera = new THREE.PerspectiveCamera(75, canvas.clientWidth / canvas.clientHeight, 0.1, 1000);
        this.electronCloudCamera.position.set(0, 0, 5);
        
        this.electronCloudRenderer = new THREE.WebGLRenderer({ canvas, antialias: true });
        this.electronCloudRenderer.setSize(canvas.clientWidth, canvas.clientHeight);
        
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
        this.electronCloudScene.add(ambientLight);
        const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
        directionalLight.position.set(5, 5, 5);
        this.electronCloudScene.add(directionalLight);

        const nucleusGeometry = new THREE.SphereGeometry(0.15, 32, 32);
        const nucleusMaterial = new THREE.MeshPhongMaterial({ color: 0x0066ff });
        const nucleus = new THREE.Mesh(nucleusGeometry, nucleusMaterial);
        this.electronCloudScene.add(nucleus);

        const valenceToggle = document.getElementById(valenceToggleId);
        if (valenceToggle) {
            this.valenceElectronsVisible = valenceToggle.checked;
            valenceToggle.onchange = (e) => this.toggleValenceElectrons(e.target.checked);
        }

        this.createElectronCloud(element);
        this.addOrbitControls(canvas, this.electronCloudCamera, 'electronCloud');
        if (valenceToggle) {
            valenceToggle.checked = this.valenceElectronsVisible;
        }
        this.animateElectronCloud();
    },

    createElectronCloud(element) {
        const objectsToRemove = [];
        this.electronCloudScene.children.forEach(child => {
            if (child.userData.isOrbital || child.userData.isAxis) {
                objectsToRemove.push(child);
            }
        });
        objectsToRemove.forEach(obj => this.electronCloudScene.remove(obj));

        this.addAxesHelper();
        const config = this.parseElectronConfig(element.fullConfig || element.config);

        config.forEach((orbital, index) => {
            const { type, level, electrons } = orbital;
            const radius = level * 0.6;
            const isValence = index === config.length - 1;
            
            if (type === 's') {
                this.createSOrbital(radius, electrons, isValence);
            } else if (type === 'p') {
                this.createPOrbitals(radius, electrons, isValence);
            } else if (type === 'd') {
                this.createDOrbitals(radius, electrons, isValence);
            } else if (type === 'f') {
                this.createFOrbitals(radius, electrons, isValence);
            }
        });
    },

    addAxesHelper() {
        const axisLength = 2.5;
        const axisGroup = new THREE.Group();
        axisGroup.userData = { isAxis: true };

        const axes = [
            { dir: new THREE.Vector3(1, 0, 0), color: 0xff4136, label: 'x' },
            { dir: new THREE.Vector3(0, 1, 0), color: 0x2ecc71, label: 'y' },
            { dir: new THREE.Vector3(0, 0, 1), color: 0x3498db, label: 'z' }
        ];

        axes.forEach(({ dir, color, label }) => {
            const material = new THREE.LineBasicMaterial({ color, linewidth: 2 });
            const points = [
                dir.clone().multiplyScalar(-axisLength),
                dir.clone().multiplyScalar(axisLength)
            ];
            const geometry = new THREE.BufferGeometry().setFromPoints(points);
            const line = new THREE.Line(geometry, material);
            axisGroup.add(line);

            const labelCanvas = document.createElement('canvas');
            labelCanvas.width = 64;
            labelCanvas.height = 64;
            const ctx = labelCanvas.getContext('2d');
            ctx.fillStyle = '#000';
            ctx.font = '32px Arial';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(label, 32, 32);

            const texture = new THREE.CanvasTexture(labelCanvas);
            const spriteMaterial = new THREE.SpriteMaterial({ map: texture, transparent: true });
            const sprite = new THREE.Sprite(spriteMaterial);
            sprite.scale.set(0.6, 0.6, 0.6);
            sprite.position.copy(dir.clone().multiplyScalar(axisLength + 0.2));
            axisGroup.add(sprite);
        });

        this.electronCloudScene.add(axisGroup);
    },

    createLobe(radius, color, opacity, scaleVec, positionVec, type, isValence) {
        const geometry = new THREE.SphereGeometry(radius, 32, 32);
        const material = new THREE.MeshPhongMaterial({
            color,
            transparent: true,
            opacity,
            shininess: 80
        });
        const lobe = new THREE.Mesh(geometry, material);
        lobe.scale.set(scaleVec.x, scaleVec.y, scaleVec.z);
        lobe.position.set(positionVec.x, positionVec.y, positionVec.z);
        lobe.userData = { isOrbital: true, type, isValence };
        if (isValence && !this.valenceElectronsVisible) {
            lobe.visible = false;
        }
        this.electronCloudScene.add(lobe);
    },

    createSOrbital(radius, electrons, isValence) {
        const opacity = electrons > 0 ? 0.35 : 0;
        this.createLobe(
            radius * 0.55,
            0xff7043,
            opacity,
            new THREE.Vector3(1, 1, 1),
            new THREE.Vector3(0, 0, 0),
            's',
            isValence
        );
    },

    createPOrbitals(radius, electrons, isValence) {
        const orientations = [
            { axis: 'x', color: 0x8e44ad },
            { axis: 'y', color: 0x9b59b6 },
            { axis: 'z', color: 0x7d3c98 }
        ];

        orientations.forEach((orientation, i) => {
            const electronsInOrbital = Math.min(2, Math.max(0, electrons - i * 2));
            if (electronsInOrbital <= 0) return;

            const opacity = 0.32 * (electronsInOrbital / 2);
            const offset = radius * 0.7;
            const scaleFactor = 1.7;

            const scale = new THREE.Vector3(1, 1, 1);
            if (orientation.axis === 'x') scale.x = scaleFactor;
            if (orientation.axis === 'y') scale.y = scaleFactor;
            if (orientation.axis === 'z') scale.z = scaleFactor;

            const positions = [
                new THREE.Vector3(
                    orientation.axis === 'x' ? offset : 0,
                    orientation.axis === 'y' ? offset : 0,
                    orientation.axis === 'z' ? offset : 0
                ),
                new THREE.Vector3(
                    orientation.axis === 'x' ? -offset : 0,
                    orientation.axis === 'y' ? -offset : 0,
                    orientation.axis === 'z' ? -offset : 0
                )
            ];

            positions.forEach(pos => {
                this.createLobe(radius * 0.35, orientation.color, opacity, scale, pos, 'p', isValence);
            });
        });
    },

    createDOrbitals(radius, electrons, isValence) {
        const color = 0x4caf50;
        const orbitals = [
            { type: 'dxy', positions: this.createCloverPositions(radius, 'xy') },
            { type: 'dxz', positions: this.createCloverPositions(radius, 'xz') },
            { type: 'dyz', positions: this.createCloverPositions(radius, 'yz') },
            { type: 'dx2y2', positions: this.createCloverPositions(radius, 'xy', true) },
            { type: 'dz2', positions: this.createZ2Positions(radius) }
        ];

        orbitals.forEach((orb, i) => {
            const electronsInOrbital = Math.min(2, Math.max(0, electrons - i * 2));
            if (electronsInOrbital <= 0) return;
            const opacity = 0.24 * (electronsInOrbital / 2);

            orb.positions.forEach(pos => {
                const scale = new THREE.Vector3(
                    Math.abs(pos.x) > 0 && Math.abs(pos.y) > 0 ? 1.4 : 1,
                    Math.abs(pos.y) > 0 && Math.abs(pos.z) > 0 ? 1.4 : 1,
                    Math.abs(pos.x) > 0 && Math.abs(pos.z) > 0 ? 1.4 : 1
                );
                this.createLobe(radius * 0.32, color, opacity, scale, pos, 'd', isValence);
            });

            if (orb.type === 'dz2') {
                const ringGeometry = new THREE.TorusGeometry(radius * 0.6, radius * 0.08, 16, 32);
                const ringMaterial = new THREE.MeshPhongMaterial({ color, transparent: true, opacity: opacity * 0.9 });
                const ring = new THREE.Mesh(ringGeometry, ringMaterial);
                ring.rotation.x = Math.PI / 2;
                ring.userData = { isOrbital: true, type: 'd', isValence };
                this.electronCloudScene.add(ring);
            }
        });
    },

    createFOrbitals(radius, electrons, isValence) {
        const color = 0x42a5f5;
        const orbitals = [
            this.createCloverPositions(radius * 0.95, 'xy'),
            this.createCloverPositions(radius * 0.95, 'xz'),
            this.createCloverPositions(radius * 0.95, 'yz'),
            this.createDiagonalPositions(radius),
            this.createDiagonalPositions(radius, true),
            this.createZ2Positions(radius * 0.9),
            this.createCloverPositions(radius * 0.8, 'xy', true)
        ];

        orbitals.forEach((positions, i) => {
            const electronsInOrbital = Math.min(2, Math.max(0, electrons - i * 2));
            if (electronsInOrbital <= 0) return;
            const opacity = 0.22 * (electronsInOrbital / 2);

            positions.forEach(pos => {
                const scale = new THREE.Vector3(1.35, 1.35, 1.35);
                this.createLobe(radius * 0.28, color, opacity, scale, pos, 'f', isValence);
            });
        });
    },

    createCloverPositions(radius, plane, rotated = false) {
        const offset = radius * 0.65;
        if (plane === 'xy') {
            return rotated
                ? [
                    new THREE.Vector3(offset, offset, 0),
                    new THREE.Vector3(-offset, offset, 0),
                    new THREE.Vector3(offset, -offset, 0),
                    new THREE.Vector3(-offset, -offset, 0)
                ]
                : [
                    new THREE.Vector3(offset, 0, 0),
                    new THREE.Vector3(-offset, 0, 0),
                    new THREE.Vector3(0, offset, 0),
                    new THREE.Vector3(0, -offset, 0)
                ];
        }
        if (plane === 'xz') {
            return [
                new THREE.Vector3(offset, 0, 0),
                new THREE.Vector3(-offset, 0, 0),
                new THREE.Vector3(0, 0, offset),
                new THREE.Vector3(0, 0, -offset)
            ];
        }
        // yz
        return [
            new THREE.Vector3(0, offset, 0),
            new THREE.Vector3(0, -offset, 0),
            new THREE.Vector3(0, 0, offset),
            new THREE.Vector3(0, 0, -offset)
        ];
    },

    createDiagonalPositions(radius, flipped = false) {
        const offset = radius * 0.55;
        return [
            new THREE.Vector3(offset, offset, flipped ? offset : -offset),
            new THREE.Vector3(-offset, offset, flipped ? offset : -offset),
            new THREE.Vector3(offset, -offset, flipped ? offset : -offset),
            new THREE.Vector3(-offset, -offset, flipped ? offset : -offset)
        ];
    },

    createZ2Positions(radius) {
        const offset = radius * 0.7;
        return [
            new THREE.Vector3(0, 0, offset),
            new THREE.Vector3(0, 0, -offset)
        ];
    },

    parseElectronConfig(configStr) {
        const configs = [];
        const pattern = /(\d+)([spdf])([⁰¹²³⁴⁵⁶⁷⁸⁹¹⁰]+)/g;
        let match;
        
        while ((match = pattern.exec(configStr)) !== null) {
            const level = parseInt(match[1]);
            const type = match[2];
            const electrons = this.superscriptToNumber(match[3]);
            configs.push({ level, type, electrons });
        }
        return configs;
    },

    superscriptToNumber(str) {
        const map = { '⁰': 0, '¹': 1, '²': 2, '³': 3, '⁴': 4, '⁵': 5, '⁶': 6, '⁷': 7, '⁸': 8, '⁹': 9 };
        return parseInt(str.split('').map(c => map[c] !== undefined ? map[c] : c).join(''));
    },

    setupBohrModel(element) {
        const canvas = document.getElementById('bohrCanvas');
        if (!canvas) return;

        if (this.bohrRenderer) {
            this.bohrRenderer.dispose();
        }

        this.bohrScene = new THREE.Scene();
        this.bohrScene.background = new THREE.Color(0xffffff);
        
        this.bohrCamera = new THREE.PerspectiveCamera(75, canvas.clientWidth / canvas.clientHeight, 0.1, 1000);
        this.bohrCamera.position.set(0, 0, 5);
        
        this.bohrRenderer = new THREE.WebGLRenderer({ canvas, antialias: true });
        this.bohrRenderer.setSize(canvas.clientWidth, canvas.clientHeight);
        
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
        this.bohrScene.add(ambientLight);
        const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
        directionalLight.position.set(5, 5, 5);
        this.bohrScene.add(directionalLight);

        const nucleusGeometry = new THREE.SphereGeometry(0.2, 32, 32);
        const nucleusMaterial = new THREE.MeshPhongMaterial({ color: 0x0066ff });
        const nucleus = new THREE.Mesh(nucleusGeometry, nucleusMaterial);
        this.bohrScene.add(nucleus);

        const shells = [2, 8, 18, 32];
        let remainingElectrons = element.number;
        
        for (let shell = 0; shell < 4 && remainingElectrons > 0; shell++) {
            const electronsInShell = Math.min(remainingElectrons, shells[shell]);
            const radius = (shell + 1) * 0.8;
            
            const ringGeometry = new THREE.TorusGeometry(radius, 0.02, 16, 100);
            const ringMaterial = new THREE.MeshBasicMaterial({ color: 0x0066ff, transparent: true, opacity: 0.3 });
            const ring = new THREE.Mesh(ringGeometry, ringMaterial);
            ring.rotation.x = Math.PI / 2;
            this.bohrScene.add(ring);
            
            for (let i = 0; i < electronsInShell; i++) {
                const angle = (2 * Math.PI * i) / electronsInShell;
                const electronGeometry = new THREE.SphereGeometry(0.1, 16, 16);
                const electronMaterial = new THREE.MeshPhongMaterial({ color: 0xff0000 });
                const electron = new THREE.Mesh(electronGeometry, electronMaterial);
                electron.position.x = Math.cos(angle) * radius;
                electron.position.z = Math.sin(angle) * radius;
                electron.userData = { angle, radius, shell, speed: this.bohrSpeed };
                this.bohrScene.add(electron);
            }
            
            remainingElectrons -= electronsInShell;
        }
        
        this.addOrbitControls(canvas, this.bohrCamera, 'bohr');
        this.animateBohrModel();
    },

    updateElectronConfig(element) {
        const display = document.getElementById('electronConfigDisplay');
        const shorthandDisplay = document.getElementById('shorthandDisplay');
        
        if (!display) return;

        const fullConfig = element.fullConfig || element.config;
        const shorthandConfig = element.config;
        
        display.innerHTML = this.renderElectronConfig(fullConfig);
        shorthandDisplay.textContent = shorthandConfig;
    },

    renderElectronConfig(configStr) {
        const configs = this.parseElectronConfig(configStr);
        let html = '<div style="display: flex; flex-direction: column; gap: 10px;">';
        
        configs.forEach(config => {
            const { level, type, electrons } = config;
            html += `<div style="display: flex; align-items: center; gap: 10px;">`;
            html += `<span style="font-weight: 600; min-width: 40px;">${level}${type}:</span>`;
            
            const maxElectrons = type === 's' ? 2 : type === 'p' ? 6 : type === 'd' ? 10 : 14;
            const orbitals = type === 's' ? 1 : type === 'p' ? 3 : type === 'd' ? 5 : 7;
            
            for (let i = 0; i < orbitals; i++) {
                const electronsInOrbital = Math.min(2, Math.max(0, electrons - i * 2));
                html += `<div style="display: inline-flex; flex-direction: column; border: 2px solid #333; padding: 4px; margin: 2px; min-width: 30px; align-items: center;">`;
                if (electronsInOrbital >= 1) html += `<span style="font-size: 16px;">↑</span>`;
                if (electronsInOrbital >= 2) html += `<span style="font-size: 16px;">↓</span>`;
                html += `</div>`;
            }
            
            html += `</div>`;
        });
        
        html += '</div>';
        return html;
    },

    toggleValenceElectrons(forceState) {
        if (typeof forceState === 'boolean') {
            this.valenceElectronsVisible = forceState;
        } else {
            this.valenceElectronsVisible = !this.valenceElectronsVisible;
        }
        
        if (this.electronCloudScene) {
            this.electronCloudScene.children.forEach(child => {
                if (child.userData.isOrbital && child.userData.isValence) {
                    child.visible = this.valenceElectronsVisible;
                }
            });
        }

        const mainToggle = document.getElementById('valenceElectronToggle');
        if (mainToggle) {
            mainToggle.checked = this.valenceElectronsVisible;
        }
    },

    toggleShorthand() {
        const checkbox = document.getElementById('shorthandToggle');
        const display = document.getElementById('electronConfigDisplay');
        const shorthandDisplay = document.getElementById('shorthandDisplay');
        
        if (!checkbox || !display) return;
        
        if (checkbox.checked) {
            display.style.display = 'none';
            shorthandDisplay.style.display = 'block';
        } else {
            display.style.display = 'block';
            shorthandDisplay.style.display = 'none';
        }
    },

    addOrbitControls(canvas, camera, type) {
        let isDragging = false;
        let previousMousePosition = { x: 0, y: 0 };
        
        canvas.addEventListener('mousedown', (e) => {
            isDragging = true;
            previousMousePosition = { x: e.offsetX, y: e.offsetY };
        });
        
        canvas.addEventListener('mousemove', (e) => {
            if (!isDragging) return;
            const deltaX = e.offsetX - previousMousePosition.x;
            const deltaY = e.offsetY - previousMousePosition.y;
            
            const scene = type === 'electronCloud' ? this.electronCloudScene : this.bohrScene;
            scene.rotation.y += deltaX * 0.01;
            scene.rotation.x += deltaY * 0.01;
            
            previousMousePosition = { x: e.offsetX, y: e.offsetY };
        });
        
        canvas.addEventListener('mouseup', () => {
            isDragging = false;
        });
        
        canvas.addEventListener('wheel', (e) => {
            e.preventDefault();
            camera.position.z += e.deltaY * 0.01;
            camera.position.z = Math.max(2, Math.min(10, camera.position.z));
        });
    },

    animateElectronCloud() {
        requestAnimationFrame(() => this.animateElectronCloud());
        if (this.electronCloudScene && this.electronCloudRenderer && this.electronCloudCamera) {
            if (!this.electronCloudPaused) {
                this.electronCloudScene.rotation.y += this.electronCloudSpeed;
            }
            this.electronCloudRenderer.render(this.electronCloudScene, this.electronCloudCamera);
        }
    },

    animateBohrModel() {
        requestAnimationFrame(() => this.animateBohrModel());
        if (this.bohrScene && this.bohrRenderer && this.bohrCamera) {
            if (!this.bohrPaused) {
                this.bohrScene.children.forEach(child => {
                    if (child.userData && child.userData.angle !== undefined) {
                        child.userData.angle += child.userData.speed;
                        child.position.x = Math.cos(child.userData.angle) * child.userData.radius;
                        child.position.z = Math.sin(child.userData.angle) * child.userData.radius;
                    }
                });
            }
            this.bohrRenderer.render(this.bohrScene, this.bohrCamera);
        }
    }
};

// Simple in-browser Class Drive
const driveManager = {
    storageKey: 'classDriveFiles',
    files: [],
    currentUser: null,

    init() {
        this.currentUser = app.currentUser || JSON.parse(localStorage.getItem('currentUser') || 'null');
        this.load();
        this.cacheDom();
        this.bindEvents();
        this.render();
        this.updateSummary();
    },

    cacheDom() {
        this.listEl = document.getElementById('driveFileList');
        this.fileInput = document.getElementById('driveFileInput');
        this.folderInput = document.getElementById('driveFolderInput');
        this.uploadBtn = document.getElementById('driveUploadBtn');
        this.searchInput = document.getElementById('driveSearchInput');
        this.roleFilter = document.getElementById('driveRoleFilter');
        this.sortSelect = document.getElementById('driveSortSelect');
        this.classNameEl = document.getElementById('driveClassName');
        this.userRoleEl = document.getElementById('driveUserRole');
        this.fileCountEl = document.getElementById('driveFileCount');
    },

    bindEvents() {
        this.uploadBtn?.addEventListener('click', () => this.handleUpload());
        this.searchInput?.addEventListener('input', () => this.render());
        this.roleFilter?.addEventListener('change', () => this.render());
        this.sortSelect?.addEventListener('change', () => this.render());
    },

    load() {
        const stored = localStorage.getItem(this.storageKey);
        this.files = stored ? JSON.parse(stored) : [];
    },

    save() {
        localStorage.setItem(this.storageKey, JSON.stringify(this.files));
    },

    handleUpload() {
        if (!this.currentUser) return;
        const file = this.fileInput?.files?.[0];
        if (!file) {
            app.showNotification('Please choose a file to upload', 'error');
            return;
        }

        const reader = new FileReader();
        reader.onload = () => {
            const entry = {
                id: crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random()}`,
                name: file.name,
                size: file.size,
                type: file.type || 'file',
                dataUrl: reader.result,
                uploader: this.currentUser.email,
                uploaderName: this.currentUser.name || this.currentUser.email,
                role: this.currentUser.type || 'student',
                folder: this.folderInput?.value || '',
                pinned: false,
                createdAt: Date.now()
            };
            this.files.unshift(entry);
            this.save();
            this.render();
            this.updateSummary();
            if (this.fileInput) this.fileInput.value = '';
            if (this.folderInput) this.folderInput.value = '';
            app.showSuccessNotification('File uploaded to Class Drive');
        };
        reader.readAsDataURL(file);
    },

    filteredFiles() {
        const term = (this.searchInput?.value || '').toLowerCase();
        const role = this.roleFilter?.value || '';
        let items = [...this.files];

        if (term) {
            items = items.filter(f =>
                f.name.toLowerCase().includes(term) ||
                f.uploaderName.toLowerCase().includes(term) ||
                (f.folder || '').toLowerCase().includes(term)
            );
        }
        if (role) {
            items = items.filter(f => f.role === role);
        }

        const sort = this.sortSelect?.value || 'newest';
        items.sort((a, b) => {
            if (sort === 'oldest') return a.createdAt - b.createdAt;
            if (sort === 'name') return a.name.localeCompare(b.name);
            if (sort === 'size') return b.size - a.size;
            return b.createdAt - a.createdAt; // newest
        });
        return items;
    },

    render() {
        if (!this.listEl) return;
        const files = this.filteredFiles();
        this.listEl.innerHTML = '';
        if (!files.length) {
            this.listEl.innerHTML = `<p class="empty-state">No files yet. Upload to get started.</p>`;
            this.updateSummary();
            return;
        }

        files.forEach(file => {
            const card = document.createElement('div');
            card.className = 'drive-file-card';

            const roleClass = file.role === 'teacher' ? 'instructor' : 'student';
            const sizeKb = Math.max(1, Math.round(file.size / 1024));
            const date = new Date(file.createdAt).toLocaleString();

            card.innerHTML = `
                <div class="drive-file-main">
                    <div class="drive-file-title">
                        <span class="pill ${roleClass}">${file.role === 'teacher' ? 'Instructor' : 'Student'}</span>
                        ${file.pinned ? '<span class="pill pinned">Pinned</span>' : ''}
                        <h4>${file.name}</h4>
                    </div>
                    <p class="meta">By ${file.uploaderName} • ${sizeKb} KB • ${date}${file.folder ? ` • ${file.folder}` : ''}</p>
                </div>
                <div class="drive-file-actions">
                    <button class="link-btn" data-id="${file.id}" data-action="download">Download</button>
                    ${this.canPin() ? `<button class="link-btn" data-id="${file.id}" data-action="pin">${file.pinned ? 'Unpin' : 'Pin'}</button>` : ''}
                    ${this.canDelete(file) ? `<button class="link-btn danger" data-id="${file.id}" data-action="delete">Delete</button>` : ''}
                </div>
            `;

            card.querySelectorAll('button').forEach(btn => {
                btn.addEventListener('click', (e) => this.handleAction(e));
            });

            this.listEl.appendChild(card);
        });

        this.updateSummary();
    },

    handleAction(e) {
        const btn = e.currentTarget;
        const id = btn.getAttribute('data-id');
        const action = btn.getAttribute('data-action');
        const file = this.files.find(f => f.id === id);
        if (!file) return;

        if (action === 'download') {
            const link = document.createElement('a');
            link.href = file.dataUrl;
            link.download = file.name;
            link.click();
        } else if (action === 'pin' && this.canPin()) {
            file.pinned = !file.pinned;
            this.save();
            this.render();
        } else if (action === 'delete' && this.canDelete(file)) {
            this.files = this.files.filter(f => f.id !== id);
            this.save();
            this.render();
            this.updateSummary();
        }
    },

    canPin() {
        return this.currentUser && this.currentUser.type === 'teacher';
    },

    canDelete(file) {
        if (!this.currentUser) return false;
        if (this.currentUser.type === 'teacher') return true;
        return file.uploader === this.currentUser.email;
    },

    updateSummary() {
        if (this.classNameEl) this.classNameEl.textContent = 'Default Class';
        if (this.userRoleEl) this.userRoleEl.textContent = this.currentUser ? (this.currentUser.type || 'student') : '—';
        if (this.fileCountEl) this.fileCountEl.textContent = this.files.length;
    }
};

// Main Application Controller
const app = {
    currentUser: null,
    currentPage: null,

    init() {
        const savedUser = localStorage.getItem('currentUser');
        if (savedUser) {
            this.currentUser = JSON.parse(savedUser);
            this.showMainApp();
        }

        this.initializeData();
        this.initializeAuth();
        
        document.getElementById('menuToggle')?.addEventListener('click', () => {
            document.getElementById('sideMenu')?.classList.toggle('open');
            document.getElementById('menuBackdrop')?.classList.toggle('show');
        });

        document.getElementById('menuBackdrop')?.addEventListener('click', () => {
            document.getElementById('sideMenu')?.classList.remove('open');
            document.getElementById('menuBackdrop')?.classList.remove('show');
        });

        document.getElementById('logoutBtn')?.addEventListener('click', () => {
            localStorage.removeItem('currentUser');
            location.reload();
        });

        periodicTable.init();
        
        document.getElementById('valenceElectronToggle')?.addEventListener('change', () => {
            simulationManager.toggleValenceElectrons();
        });
        
        document.getElementById('shorthandToggle')?.addEventListener('change', () => {
            simulationManager.toggleShorthand();
        });
    },

    initializeData() {
        if (!localStorage.getItem('users')) {
            const users = [
                { email: 'teacher@test.com', password: 'teacher123', name: 'Test Teacher', type: 'teacher' },
                { email: 'student@test.com', password: 'student123', name: 'Test Student', type: 'student' }
            ];
            localStorage.setItem('users', JSON.stringify(users));
        }
    },

    initializeAuth() {
        const authForm = document.getElementById('authForm');
        const toggleAuth = document.getElementById('toggleAuth');
        const nameGroup = document.getElementById('nameGroup');
        const userTypeGroup = document.getElementById('userTypeGroup');

        let isLoginMode = true;

        toggleAuth?.addEventListener('click', (e) => {
            e.preventDefault();
            isLoginMode = !isLoginMode;
            nameGroup.style.display = isLoginMode ? 'none' : 'block';
            userTypeGroup.style.display = isLoginMode ? 'none' : 'block';
            
            const submitBtn = authForm.querySelector('button[type="submit"]');
            if (submitBtn) {
                submitBtn.textContent = isLoginMode ? 'Login' : 'Sign-up';
            }
            
            const formTitle = document.querySelector('.form-title');
            if (formTitle) {
                formTitle.textContent = isLoginMode ? 'Login' : 'Sign-up';
            }
            
            const toggleText = document.querySelector('.toggle-auth');
            if (toggleText) {
                toggleText.innerHTML = isLoginMode 
                    ? "Don't have an existing account? <a href='#' id='toggleAuth'>Sign-up</a>"
                    : "Already have an account? <a href='#' id='toggleAuth'>Login</a>";
                
                const newToggleAuth = document.getElementById('toggleAuth');
                newToggleAuth?.addEventListener('click', (e) => {
                    e.preventDefault();
                    toggleAuth.click();
                });
            }
        });

        authForm?.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;
            const name = document.getElementById('name').value;
            const userType = document.getElementById('userType')?.value || 'student';
            
            const users = JSON.parse(localStorage.getItem('users') || '[]');
            
            if (isLoginMode) {
                const user = users.find(u => u.email === email && u.password === password);
                if (user) {
                    localStorage.setItem('currentUser', JSON.stringify(user));
                    this.showSuccessNotification('Login successful!');
                    setTimeout(() => {
                        this.currentUser = user;
                        this.showMainApp();
                    }, 1000);
                } else {
                    this.showNotification('Invalid credentials', 'error');
                }
            } else {
                if (users.find(u => u.email === email)) {
                    this.showNotification('User already exists', 'error');
                    return;
                }
                
                if (!name) {
                    this.showNotification('Please enter your name', 'error');
                    return;
                }
                
                const newUser = { email, password, name, type: userType };
                users.push(newUser);
                localStorage.setItem('users', JSON.stringify(users));
                localStorage.setItem('currentUser', JSON.stringify(newUser));
                
                this.showSuccessNotification('Registration successful!');
                setTimeout(() => {
                    this.currentUser = newUser;
                    this.showMainApp();
                }, 1000);
            }
        });
    },

    showMainApp() {
        document.getElementById('loginModal').style.display = 'none';
        document.getElementById('mainContainer').style.display = 'flex';
        this.loadUserInterface();
    },

    loadUserInterface() {
        const menuNav = document.getElementById('menuNav');
        
        menuNav.innerHTML = `
            <div class="menu-item active" onclick="app.navigateTo('home')">
                <span><h3><b>Home<b><h3></span>
            </div>
            <div class="menu-item" onclick="app.navigateTo('history')">
                <span><b>History and Development of the Quantum Mechanical Model<b></span>
            </div>
            <div class="menu-item" onclick="app.navigateTo('quantumNumbers')">
                <span><b>The Four Quantum Numbers<b></span>
            </div>
            <div class="menu-item" onclick="app.navigateTo('periodicTable')">
                <span><b>Periodic Table Simulation<b></span>
            </div>
            <div class="menu-item" onclick="app.navigateTo('electronConfig')">
                <span><b>Electron Configuration<b></span>
            </div>
            <div class="menu-item" onclick="app.navigateTo('classDrive')">
                <span><b>Class Drive<b></span>
            </div>
            <div class="menu-item" onclick="app.navigateTo('activities')">
                <span><b>Activities<b></span>
            </div>
        `;
        
        this.navigateTo('home');
    },

    navigateTo(pageName) {
        document.querySelectorAll('.page').forEach(page => {
            page.classList.remove('active');
        });
        
        document.querySelectorAll('.menu-item').forEach(item => {
            item.classList.remove('active');
        });
        
        const pageMap = {
            'home': 'homePage',
            'history': 'historyPage',
            'quantumNumbers': 'quantumNumbersPage',
            'periodicTable': 'periodicTablePage',
            'electronConfig': 'electronConfigPage',
            'classDrive': 'classDrivePage',
            'activities': 'activitiesPage'
        };
        
        const pageId = pageMap[pageName];
        if (pageId) {
            const page = document.getElementById(pageId);
            if (page) {
                page.classList.add('active');
                this.currentPage = pageName;
                
                document.querySelectorAll('.menu-item').forEach(item => {
                    if (item.getAttribute('onclick')?.includes(pageName)) {
                        item.classList.add('active');
                    }
                });
                
                document.getElementById('sideMenu')?.classList.remove('open');
                document.getElementById('menuBackdrop')?.classList.remove('show');
                this.loadPageContent(pageName);
            }
        }
    },

    loadPageContent(pageName) {
        if (pageName === 'periodicTable') {
            setTimeout(() => {
                periodicTable.render('periodicTable');
                if (periodicTable.selectedElement) {
                    simulationManager.updateElementDetails(periodicTable.selectedElement);
                    simulationManager.setupElectronCloud(periodicTable.selectedElement);
                    simulationManager.setupBohrModel(periodicTable.selectedElement);
                    simulationManager.updateElectronConfig(periodicTable.selectedElement);
                }
            }, 100);
        }

        if (pageName === 'classDrive') {
            setTimeout(() => {
                driveManager.init();
            }, 50);
        }

    },

    showNotification(message, type = 'success') {
        const notification = document.getElementById('successNotification');
        const notificationText = document.getElementById('notificationText');
        
        if (notification && notificationText) {
            notificationText.textContent = message;
            notification.style.background = type === 'success' ? '#10b981' : '#ef4444';
            notification.style.display = 'flex';
            
            setTimeout(() => {
                notification.style.display = 'none';
            }, 3000);
        }
    },

    showSuccessNotification(message) {
        this.showNotification(message, 'success');
    }
};

document.addEventListener('DOMContentLoaded', () => {
    app.init();
});