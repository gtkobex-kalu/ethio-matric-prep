export const HIGH_SCHOOL_CURRICULUM = {
  Mathematics: {
    lessons: [
      // ==================== TRACK 1: FOUNDATIONS, NUMBERS & ALGEBRA ====================
      // 1.1 Sets & Set Operations (from G9 Unit 1)
      { id: "M_T1_1_L1", type: "lesson", title: "1.1.1 Sets, Elements, and Set Descriptions" },
      { id: "M_T1_1_L2", type: "lesson", title: "1.1.2 The Notion of Sets and Operations on Sets" },
      { id: "M_T1_1_L3", type: "lesson", title: "1.1.3 Real-Life Applications of Sets" },
      { id: "M_T1_1_Q1", type: "quiz", title: "⚡ Quiz 1.1: Sets & Set Operations" },

      // 1.2 The Real Number System (from G9 Unit 2)
      { id: "M_T1_2_L1", type: "lesson", title: "1.2.1 Natural Numbers and Integers" },
      { id: "M_T1_2_L2", type: "lesson", title: "1.2.2 Rational and Irrational Numbers" },
      { id: "M_T1_2_L3", type: "lesson", title: "1.2.3 Properties and Operations of Real Numbers" },
      { id: "M_T1_2_Q1", type: "quiz", title: "⚡ Quiz 1.2: The Real Number System" },

      // 1.3 Linear & Non-Linear Equations (from G9 Unit 3)
      { id: "M_T1_3_L1", type: "lesson", title: "1.3.1 Linear Equations in One Variable" },
      { id: "M_T1_3_L2", type: "lesson", title: "1.3.2 Systems of Linear Equations in Two Variables" },
      { id: "M_T1_3_L3", type: "lesson", title: "1.3.3 Solving Non-Linear Equations" },
      { id: "M_T1_3_L4", type: "lesson", title: "1.3.4 Applications of Equations" },
      { id: "M_T1_3_Q1", type: "quiz", title: "⚡ Quiz 1.3: Linear & Non-Linear Equations" },

      // 1.4 Inequalities (from G9 Unit 4)
      { id: "M_T1_4_L1", type: "lesson", title: "1.4.1 Linear Inequalities in One and Two Variables" },
      { id: "M_T1_4_L2", type: "lesson", title: "1.4.2 Inequalities Involving Absolute Value" },
      { id: "M_T1_4_L3", type: "lesson", title: "1.4.3 Quadratic Inequalities and Applications" },
      { id: "M_T1_4_Q1", type: "quiz", title: "⚡ Quiz 1.4: Linear, Absolute Value & Quadratic Inequalities" },

      { id: "M_T1_TEST", type: "test", title: "🏆 Track 1 Mastery Test: Foundations, Numbers & Algebra" },

      // ==================== TRACK 2: RELATIONS & FUNCTIONS ====================
      // 2.1 Core Relations & Functions
      { id: "M_T2_1_L1", type: "lesson", title: "2.1.1 Relations, Domain, and Range" },
      { id: "M_T2_1_L2", type: "lesson", title: "2.1.2 Definition and Types of Functions (One-to-One, Onto, Power, Absolute Value, Signum, Greatest Integer)" },
      { id: "M_T2_1_Q1", type: "quiz", title: "⚡ Quiz 2.1: Relations, Domain, Range & Function Types" },

      // 2.2 Advanced Function Operations
      { id: "M_T2_2_L1", type: "lesson", title: "2.2.1 Composition of Functions" },
      { id: "M_T2_2_L2", type: "lesson", title: "2.2.2 Inverse of Relations, Inverse Functions, and Their Graphs" },
      { id: "M_T2_2_L3", type: "lesson", title: "2.2.3 Applications of Relations and Functions" },
      { id: "M_T2_2_Q1", type: "quiz", title: "⚡ Quiz 2.2: Function Composition & Inverses" },

      { id: "M_T2_TEST", type: "test", title: "🏆 Track 2 Mastery Test: Relations & Functions" },

      // ==================== TRACK 3: POLYNOMIAL, RATIONAL, EXPONENTIAL & LOGARITHMIC FUNCTIONS ====================
      // 3.1 Polynomial Functions
      { id: "M_T3_1_L1", type: "lesson", title: "3.1.1 Definition and Operations on Polynomial Functions" },
      { id: "M_T3_1_L2", type: "lesson", title: "3.1.2 Theorems on Polynomials (Remainder & Factor Theorems)" },
      { id: "M_T3_1_L3", type: "lesson", title: "3.1.3 Zeros and Graphs of Polynomial Functions" },
      { id: "M_T3_1_Q1", type: "quiz", title: "⚡ Quiz 3.1: Polynomials, Remainder/Factor Theorems & Graphs" },

      // 3.2 Rational Expressions & Functions
      { id: "M_T3_2_L1", type: "lesson", title: "3.2.1 Simplifying Rational Expressions" },
      { id: "M_T3_2_L2", type: "lesson", title: "3.2.2 Rational Equations and Rational Inequalities" },
      { id: "M_T3_2_L3", type: "lesson", title: "3.2.3 Rational Functions, Asymptotes, and Graphs" },
      { id: "M_T3_2_Q1", type: "quiz", title: "⚡ Quiz 3.2: Rational Expressions, Equations & Asymptotes" },

      // 3.3 Exponential & Logarithmic Functions
      { id: "M_T3_3_L1", type: "lesson", title: "3.3.1 Laws of Exponents and Logarithms" },
      { id: "M_T3_3_L2", type: "lesson", title: "3.3.2 Exponential and Logarithmic Functions and Their Graphs" },
      { id: "M_T3_3_L3", type: "lesson", title: "3.3.3 Solving Exponential and Logarithmic Equations" },
      { id: "M_T3_3_L4", type: "lesson", title: "3.3.4 Applications of Exponential and Logarithmic Growth/Decay" },
      { id: "M_T3_3_Q1", type: "quiz", title: "⚡ Quiz 3.3: Exponents, Logarithms & Applications" },

      { id: "M_T3_TEST", type: "test", title: "🏆 Track 3 Mastery Test: Polynomial, Rational, Exponential & Logarithmic Functions" },

      // ==================== TRACK 4: TRIGONOMETRY ====================
      // 4.1 Foundations of Trigonometry
      { id: "M_T4_1_L1", type: "lesson", title: "4.1.1 Right-Angled Triangles and Basic Trigonometric Ratios" },
      { id: "M_T4_1_L2", type: "lesson", title: "4.1.2 Radian Measure of Angles" },
      { id: "M_T4_1_Q1", type: "quiz", title: "⚡ Quiz 4.1: Right-Triangle Trig & Radian Measure" },

      // 4.2 Trigonometric Functions & Identities
      { id: "M_T4_2_L1", type: "lesson", title: "4.2.1 Basic Trigonometric Functions and Their Graphs" },
      { id: "M_T4_2_L2", type: "lesson", title: "4.2.2 Trigonometric Identities and Solving Trigonometric Equations" },
      { id: "M_T4_2_L3", type: "lesson", title: "4.2.3 Applications of Trigonometry" },
      { id: "M_T4_2_Q1", type: "quiz", title: "⚡ Quiz 4.2: Trig Graphs, Identities & Equations" },

      { id: "M_T4_TEST", type: "test", title: "🏆 Track 4 Mastery Test: Trigonometry" },

      // ==================== TRACK 5: GEOMETRY, COORDINATE SYSTEMS & TRANSFORMATIONS ====================
      // 5.1 Plane Geometry: Polygons, Congruency & Similarity
      { id: "M_T5_1_L1", type: "lesson", title: "5.1.1 Interior and Exterior Angles of Convex & Regular Polygons" },
      { id: "M_T5_1_L2", type: "lesson", title: "5.1.2 Properties of Regular Polygons" },
      { id: "M_T5_1_L3", type: "lesson", title: "5.1.3 Congruency of Triangles" },
      { id: "M_T5_1_L4", type: "lesson", title: "5.1.4 Similar Plane Figures: Theorems, Perimeter Ratios, Area Ratios, and Constructions" },
      { id: "M_T5_1_Q1", type: "quiz", title: "⚡ Quiz 5.1: Polygons, Congruency & Similarity" },

      // 5.2 Circles
      { id: "M_T5_2_L1", type: "lesson", title: "5.2.1 Symmetrical and Angle Properties of Circles" },
      { id: "M_T5_2_L2", type: "lesson", title: "5.2.2 Arc Length, Perimeters, and Areas of Segments and Sectors" },
      { id: "M_T5_2_L3", type: "lesson", title: "5.2.3 Theorems on Angles and Arcs from Intersecting Lines" },
      { id: "M_T5_2_Q1", type: "quiz", title: "⚡ Quiz 5.2: Circle Theorems, Arcs & Sectors" },

      // 5.3 Solid Figures (3D Geometry)
      { id: "M_T5_3_L1", type: "lesson", title: "5.3.1 Cylinders, Prisms, Pyramids, Cones, and Spheres" },
      { id: "M_T5_3_L2", type: "lesson", title: "5.3.2 Frustum of Pyramids and Cones" },
      { id: "M_T5_3_L3", type: "lesson", title: "5.3.3 Surface Areas and Volumes of Composed Solids" },
      { id: "M_T5_3_Q1", type: "quiz", title: "⚡ Quiz 5.3: 3D Solids, Frustums & Composed Figures" },

      // 5.4 Coordinate Geometry
      { id: "M_T5_4_L1", type: "lesson", title: "5.4.1 Distance Between Two Points and Division of a Line Segment" },
      { id: "M_T5_4_L2", type: "lesson", title: "5.4.2 Equations of a Line and Slopes of Parallel/Perpendicular Lines" },
      { id: "M_T5_4_L3", type: "lesson", title: "5.4.3 Equation of a Circle" },
      { id: "M_T5_4_Q1", type: "quiz", title: "⚡ Quiz 5.4: Lines, Slopes & Circle Equations" },

      // 5.5 Transformations of the Plane
      { id: "M_T5_5_L1", type: "lesson", title: "5.5.1 Translation, Reflection, and Rotation" },
      { id: "M_T5_5_L2", type: "lesson", title: "5.5.2 Applications of Plane Transformations" },
      { id: "M_T5_5_Q1", type: "quiz", title: "⚡ Quiz 5.5: Translations, Reflections & Rotations" },

      { id: "M_T5_TEST", type: "test", title: "🏆 Track 5 Mastery Test: Geometry, Coordinate Systems & Transformations" },

      // ==================== TRACK 6: VECTORS & MATRICES ====================
      // 6.1 Vectors in Two Dimensions
      { id: "M_T6_1_L1", type: "lesson", title: "6.1.1 Scalar vs. Vector Quantities and Vector Representation" },
      { id: "M_T6_1_L2", type: "lesson", title: "6.1.2 Vector Operations and Position Vectors" },
      { id: "M_T6_1_L3", type: "lesson", title: "6.1.3 Scalar (Dot) Product, Vector (Cross) Product, and Applications" },
      { id: "M_T6_1_Q1", type: "quiz", title: "⚡ Quiz 6.1: 2D Vectors, Dot Product & Cross Product" },

      // 6.2 Matrices
      { id: "M_T6_2_L1", type: "lesson", title: "6.2.1 Concept, Special Types, and Operations on Matrices" },
      { id: "M_T6_2_L2", type: "lesson", title: "6.2.2 Elementary Row Operations" },
      { id: "M_T6_2_L3", type: "lesson", title: "6.2.3 Solving Systems of Linear Equations (2 and 3 Variables)" },
      { id: "M_T6_2_L4", type: "lesson", title: "6.2.4 Inverse of a Square Matrix" },
      { id: "M_T6_2_Q1", type: "quiz", title: "⚡ Quiz 6.2: Matrix Operations, Row Reduction & Inverses" },

      // 6.3 Determinants
      { id: "M_T6_3_L1", type: "lesson", title: "6.3.1 Determinants of Order 2 and Order 3" },
      { id: "M_T6_3_L2", type: "lesson", title: "6.3.2 Minors, Cofactors, and Properties of Determinants" },
      { id: "M_T6_3_L3", type: "lesson", title: "6.3.3 Inverse of a Matrix via Determinants and Cramer's Rule" },
      { id: "M_T6_3_Q1", type: "quiz", title: "⚡ Quiz 6.3: Determinants & Cramer's Rule" },

      { id: "M_T6_TEST", type: "test", title: "🏆 Track 6 Mastery Test: Vectors & Matrices" },

      // ==================== TRACK 7: STATISTICS & PROBABILITY ====================
      // 7.1 Descriptive Statistics & Data Representation
      { id: "M_T7_1_L1", type: "lesson", title: "7.1.1 Types of Data, Grouped Data, and Graphical Representations" },
      { id: "M_T7_1_L2", type: "lesson", title: "7.1.2 Measures of Central Tendency and Interpretation" },
      { id: "M_T7_1_Q1", type: "quiz", title: "⚡ Quiz 7.1: Grouped Data & Central Tendency" },

      // 7.2 Dispersion & Sampling
      { id: "M_T7_2_L1", type: "lesson", title: "7.2.1 Measures of Absolute and Relative Dispersion" },
      { id: "M_T7_2_L2", type: "lesson", title: "7.2.2 Use of Frequency Curves and Sampling Techniques" },
      { id: "M_T7_2_Q1", type: "quiz", title: "⚡ Quiz 7.2: Dispersion, Frequency Curves & Sampling" },

      // 7.3 Counting Principles & Probability
      { id: "M_T7_3_L1", type: "lesson", title: "7.3.1 Fundamental Principle of Counting, Permutations, and Combinations" },
      { id: "M_T7_3_L2", type: "lesson", title: "7.3.2 The Binomial Theorem" },
      { id: "M_T7_3_L3", type: "lesson", title: "7.3.3 Random Experiments, Events, and Probability of an Event" },
      { id: "M_T7_3_Q1", type: "quiz", title: "⚡ Quiz 7.3: Permutations, Combinations, Binomial Theorem & Probability" },

      { id: "M_T7_TEST", type: "test", title: "🏆 Track 7 Mastery Test: Statistics & Probability" },

      // ==================== TRACK 8: SEQUENCES, CALCULUS & APPLIED MATHEMATICS ====================
      // 8.1 Sequences & Series
      { id: "M_T8_1_L1", type: "lesson", title: "8.1.1 Arithmetic and Geometric Sequences" },
      { id: "M_T8_1_L2", type: "lesson", title: "8.1.2 Sigma Notation, Partial Sums, and Infinite Series" },
      { id: "M_T8_1_L3", type: "lesson", title: "8.1.3 Applications of Sequences and Series" },
      { id: "M_T8_1_Q1", type: "quiz", title: "⚡ Quiz 8.1: Sequences, Sigma Notation & Series" },

      // 8.2 Introduction to Calculus
      { id: "M_T8_2_L1", type: "lesson", title: "8.2.1 Introduction to Derivatives and Applications of Derivatives" },
      { id: "M_T8_2_L2", type: "lesson", title: "8.2.2 Introduction to Integration" },
      { id: "M_T8_2_Q1", type: "quiz", title: "⚡ Quiz 8.2: Derivatives & Integrals" },

      // 8.3 Linear Programming
      { id: "M_T8_3_L1", type: "lesson", title: "8.3.1 Graphical Solutions of Systems of Linear Inequalities" },
      { id: "M_T8_3_L2", type: "lesson", title: "8.3.2 Finding Maximum and Minimum Values and Real-World Optimization" },
      { id: "M_T8_3_Q1", type: "quiz", title: "⚡ Quiz 8.3: Linear Programming & Optimization" },

      // 8.4 Mathematical Applications in Business
      { id: "M_T8_4_L1", type: "lesson", title: "8.4.1 Basic Business Math and Time Value of Money" },
      { id: "M_T8_4_L2", type: "lesson", title: "8.4.2 Saving, Investing, Borrowing, and Taxation" },
      { id: "M_T8_4_Q1", type: "quiz", title: "⚡ Quiz 8.4: Time Value of Money, Saving & Taxation" },

      { id: "M_T8_TEST", type: "test", title: "🏆 Track 8 Mastery Test: Sequences, Calculus & Applied Mathematics" },
    ]
  },
  Physics: {
    lessons: [
      // ==================== TRACK 1: FOUNDATIONS, MEASUREMENT & VECTORS ====================
      // 1.1 Nature & Applications of Physics
      { id: "P_T1_1_L1", type: "lesson", title: "1.1.1 Definition, Branches, and Making of Physics Knowledge" },
      { id: "P_T1_1_L2", type: "lesson", title: "1.1.2 Physics in Society, Engineering, Medicine, Defense, and Communication" },
      { id: "P_T1_1_Q1", type: "quiz", title: "⚡ Quiz 1.1: Nature & Applications of Physics" },

      // 1.2 Physical Quantities & Measurement
      { id: "P_T1_2_L1", type: "lesson", title: "1.2.1 Scales, Standards, SI Units, and Prefixes" },
      { id: "P_T1_2_L2", type: "lesson", title: "1.2.2 Unit Conversion, Measurement Safety, and Classification of Quantities" },
      { id: "P_T1_2_Q1", type: "quiz", title: "⚡ Quiz 1.2: SI Units, Conversions & Physical Quantities" },

      // 1.3 Vectors in Two Dimensions
      { id: "P_T1_3_L1", type: "lesson", title: "1.3.1 Scalars vs. Vectors and Vector Representations" },
      { id: "P_T1_3_L2", type: "lesson", title: "1.3.2 Graphical and Algebraic Vector Addition, Subtraction, and Resolution" },
      { id: "P_T1_3_L3", type: "lesson", title: "1.3.3 Product of Vectors (Scalar and Vector Products)" },
      { id: "P_T1_3_Q1", type: "quiz", title: "⚡ Quiz 1.3: Vector Resolution, Dot Product & Cross Product" },

      { id: "P_T1_TEST", type: "test", title: "🏆 Track 1 Mastery Test: Foundations, Measurement & Vectors" },

      // ==================== TRACK 2: KINEMATICS (MOTION IN 1D & 2D) ====================
      // 2.1 Motion in a Straight Line
      { id: "P_T2_1_L1", type: "lesson", title: "2.1.1 Position, Distance, Displacement, Speed, Velocity, and Acceleration" },
      { id: "P_T2_1_L2", type: "lesson", title: "2.1.2 Uniform Motion and Equations of Uniformly Accelerated Motion in 1D" },
      { id: "P_T2_1_L3", type: "lesson", title: "2.1.3 Graphical Representation of Motion and Vertical Free-Fall Motion" },
      { id: "P_T2_1_L4", type: "lesson", title: "2.1.4 Relative Velocity in One Dimension" },
      { id: "P_T2_1_Q1", type: "quiz", title: "⚡ Quiz 2.1: 1D Kinematics, Motion Graphs & Free Fall" },

      // 2.2 Two-Dimensional & Circular Motion
      { id: "P_T2_2_L1", type: "lesson", title: "2.2.1 Projectile Motion" },
      { id: "P_T2_2_L2", type: "lesson", title: "2.2.2 Uniform Circular Motion" },
      { id: "P_T2_2_Q1", type: "quiz", title: "⚡ Quiz 2.2: Projectile & Circular Motion" },

      { id: "P_T2_TEST", type: "test", title: "🏆 Track 2 Mastery Test: Kinematics (Motion in 1D & 2D)" },

      // ==================== TRACK 3: DYNAMICS, ENERGY, MOMENTUM & SIMPLE MACHINES ====================
      // 3.1 Forces & Newton's Laws of Motion
      { id: "P_T3_1_L1", type: "lesson", title: "3.1.1 The Concept of Force and Newton’s Three Laws of Motion" },
      { id: "P_T3_1_L2", type: "lesson", title: "3.1.2 Forces of Friction" },
      { id: "P_T3_1_Q1", type: "quiz", title: "⚡ Quiz 3.1: Newton’s Laws & Friction" },

      // 3.2 Work, Energy & Power
      { id: "P_T3_2_L1", type: "lesson", title: "3.2.1 Work, Kinetic Energy, Potential Energy, and Power" },
      { id: "P_T3_2_L2", type: "lesson", title: "3.2.2 Conservation of Mechanical Energy" },
      { id: "P_T3_2_Q1", type: "quiz", title: "⚡ Quiz 3.2: Work, Energy Conservation & Power" },

      // 3.3 Impulse & Linear Momentum
      { id: "P_T3_3_L1", type: "lesson", title: "3.3.1 Impulse, Linear Momentum, and Collisions" },
      { id: "P_T3_3_Q1", type: "quiz", title: "⚡ Quiz 3.3: Impulse, Momentum & Collisions" },

      // 3.4 Simple Machines
      { id: "P_T3_4_L1", type: "lesson", title: "3.4.1 Classification and Purpose of Simple Machines" },
      { id: "P_T3_4_L2", type: "lesson", title: "3.4.2 Mechanical Advantage, Velocity Ratio, Efficiency, and Machine Design" },
      { id: "P_T3_4_Q1", type: "quiz", title: "⚡ Quiz 3.4: Simple Machines & Efficiency" },

      { id: "P_T3_TEST", type: "test", title: "🏆 Track 3 Mastery Test: Dynamics, Energy, Momentum & Simple Machines" },

      // ==================== TRACK 4: ROTATIONAL DYNAMICS, GRAVITATION & PROPERTIES OF MATTER ====================
      // 4.1 Rotational Motion & Gravitation
      { id: "P_T4_1_L1", type: "lesson", title: "4.1.1 Rotational Kinematics and Rotational Dynamics" },
      { id: "P_T4_1_L2", type: "lesson", title: "4.1.2 Planetary Motion, Kepler’s Laws, and Newton’s Law of Universal Gravitation" },
      { id: "P_T4_1_Q1", type: "quiz", title: "⚡ Quiz 4.1: Rotational Dynamics, Kepler’s Laws & Gravitation" },

      // 4.2 Elasticity & Static Equilibrium
      { id: "P_T4_2_L1", type: "lesson", title: "4.2.1 Density, Specific Gravity, Elasticity, and Plasticity" },
      { id: "P_T4_2_L2", type: "lesson", title: "4.2.2 Stress, Strain, and Young’s Modulus" },
      { id: "P_T4_2_L3", type: "lesson", title: "4.2.3 First and Second Conditions of Static Equilibrium" },
      { id: "P_T4_2_Q1", type: "quiz", title: "⚡ Quiz 4.2: Elasticity, Young’s Modulus & Static Equilibrium" },

      // 4.3 Fluid Mechanics
      { id: "P_T4_3_L1", type: "lesson", title: "4.3.1 Fluid Statics, Pressure in Fluids at Rest, and Archimedes’ Principle" },
      { id: "P_T4_3_L2", type: "lesson", title: "4.3.2 Fluid Flow and High-Pressure Safety" },
      { id: "P_T4_3_Q1", type: "quiz", title: "⚡ Quiz 4.3: Fluid Pressure, Archimedes’ Principle & Fluid Flow" },

      { id: "P_T4_TEST", type: "test", title: "🏆 Track 4 Mastery Test: Rotational Dynamics, Gravitation & Properties of Matter" },

      // ==================== TRACK 5: THERMAL PHYSICS (TEMPERATURE, HEAT & CALORIMETRY) ====================
      // 5.1 Temperature & Thermal Expansion
      { id: "P_T5_1_L1", type: "lesson", title: "5.1.1 Temperature Scales, Thermometers, and Scale Conversions" },
      { id: "P_T5_1_L2", type: "lesson", title: "5.1.2 Thermal Expansion of Materials" },
      { id: "P_T5_1_Q1", type: "quiz", title: "⚡ Quiz 5.1: Temperature Scales & Thermal Expansion" },

      // 5.2 Heat Transfer & Calorimetry
      { id: "P_T5_2_L1", type: "lesson", title: "5.2.1 Concept of Heat and Heat Transfer Mechanisms (Conduction, Convection, Radiation)" },
      { id: "P_T5_2_L2", type: "lesson", title: "5.2.2 Heat Capacity, Specific Heat Capacity, Phase Changes, and Calorimetry" },
      { id: "P_T5_2_Q1", type: "quiz", title: "⚡ Quiz 5.2: Heat Transfer, Phase Changes & Calorimetry" },

      { id: "P_T5_TEST", type: "test", title: "🏆 Track 5 Mastery Test: Thermal Physics" },

      // ==================== TRACK 6: MECHANICAL WAVES, SOUND & OPTICS ====================
      // 6.1 Mechanical Oscillations & Sound Waves
      { id: "P_T6_1_L1", type: "lesson", title: "6.1.1 Wave Characteristics, Propagation, Energy Transmission, and Superposition" },
      { id: "P_T6_1_L2", type: "lesson", title: "6.1.2 Oscillations in Strings, Pendulums, and Springs" },
      { id: "P_T6_1_L3", type: "lesson", title: "6.1.3 Sound Waves and Their Characteristics" },
      { id: "P_T6_1_Q1", type: "quiz", title: "⚡ Quiz 6.1: Oscillations, Mechanical Waves & Sound" },

      // 6.2 Electromagnetic Waves & Geometrical Optics
      { id: "P_T6_2_L1", type: "lesson", title: "6.2.1 Electromagnetic Waves, the EM Spectrum, and Light as a Wave" },
      { id: "P_T6_2_L2", type: "lesson", title: "6.2.2 Laws of Reflection and Refraction, Mirrors, and Lenses" },
      { id: "P_T6_2_L3", type: "lesson", title: "6.2.3 The Human Eye, Optical Instruments, and Color Addition/Subtraction" },
      { id: "P_T6_2_Q1", type: "quiz", title: "⚡ Quiz 6.2: EM Spectrum, Reflection, Refraction & Optics" },

      { id: "P_T6_TEST", type: "test", title: "🏆 Track 6 Mastery Test: Mechanical Waves, Sound & Optics" },

      // ==================== TRACK 7: ELECTROSTATICS & ELECTRIC CIRCUITS ====================
      // 7.1 Electrostatics
      { id: "P_T7_1_L1", type: "lesson", title: "7.1.1 Electric Charges, Charging Methods, Electroscopes, and Electrical Discharge" },
      { id: "P_T7_1_L2", type: "lesson", title: "7.1.2 Coulomb’s Law, Electric Fields, and Electric Potential" },
      { id: "P_T7_1_L3", type: "lesson", title: "7.1.3 Capacitors and Capacitance" },
      { id: "P_T7_1_Q1", type: "quiz", title: "⚡ Quiz 7.1: Coulomb’s Law, Electric Fields & Capacitors" },

      // 7.2 Current Electricity & Circuits
      { id: "P_T7_2_L1", type: "lesson", title: "7.2.1 Electric Current, Voltage, Resistance, and Ohm’s Law" },
      { id: "P_T7_2_L2", type: "lesson", title: "7.2.2 Series and Parallel Resistor Combinations" },
      { id: "P_T7_2_L3", type: "lesson", title: "7.2.3 Voltmeter/Ammeter Connections and Electrical Safety" },
      { id: "P_T7_2_Q1", type: "quiz", title: "⚡ Quiz 7.2: Ohm’s Law, Resistor Networks & Circuits" },

      { id: "P_T7_TEST", type: "test", title: "🏆 Track 7 Mastery Test: Electrostatics & Electric Circuits" },

      // ==================== TRACK 8: MAGNETISM, ELECTROMAGNETISM & ELECTRONICS ====================
      // 8.1 Magnetism
      { id: "P_T8_1_L1", type: "lesson", title: "8.1.1 Magnets, Magnetic Fields, Field Lines, and Earth’s Magnetic Field" },
      { id: "P_T8_1_L2", type: "lesson", title: "8.1.2 Magnetic Forces on Moving Charges, Current-Carrying Wires, and Parallel Conductors" },
      { id: "P_T8_1_Q1", type: "quiz", title: "⚡ Quiz 8.1: Magnetic Fields & Magnetic Forces" },

      // 8.2 Electromagnetic Induction
      { id: "P_T8_2_L1", type: "lesson", title: "8.2.1 Electromagnetic Induction and Faraday’s Law" },
      { id: "P_T8_2_L2", type: "lesson", title: "8.2.2 Transformers, Applications, and Safety" },
      { id: "P_T8_2_Q1", type: "quiz", title: "⚡ Quiz 8.2: Faraday’s Law & Transformers" },

      // 8.3 Basics of Electronics
      { id: "P_T8_3_L1", type: "lesson", title: "8.3.1 Semiconductors, Diodes, Rectification, and Transistors" },
      { id: "P_T8_3_L2", type: "lesson", title: "8.3.2 Integrated Circuits, Logic Gates, and Logic Circuits" },
      { id: "P_T8_3_Q1", type: "quiz", title: "⚡ Quiz 8.3: Semiconductors, Diodes, Transistors & Logic Gates" },

      { id: "P_T8_TEST", type: "test", title: "🏆 Track 8 Mastery Test: Magnetism, Electromagnetism & Electronics" },

      // ==================== TRACK 9: MODERN & NUCLEAR PHYSICS ====================
      // 9.1 Nuclear Physics
      { id: "P_T9_1_L1", type: "lesson", title: "9.1.1 Structure of the Nucleus and Radioactivity" },
      { id: "P_T9_1_L2", type: "lesson", title: "9.1.2 Nuclear Reactions, Energy Production, Applications, and Radiation Safety" },
      { id: "P_T9_1_Q1", type: "quiz", title: "⚡ Quiz 9.1: Radioactivity, Nuclear Reactions & Safety" },

      { id: "P_T9_TEST", type: "test", title: "🏆 Track 9 Mastery Test: Modern & Nuclear Physics" },
    ]
  },
  Chemistry: {
    lessons: [
      // ==================== TRACK 1: FOUNDATIONS, MEASUREMENT & ATOMIC STRUCTURE ====================
      // 1.1 Introduction & Scientific Measurements
      { id: "C_T1_1_L1", type: "lesson", title: "1.1.1 Scope of Chemistry and Relationship with Other Natural Sciences" },
      { id: "C_T1_1_L2", type: "lesson", title: "1.1.2 Measurements, SI Units, and Experimental Methods in Chemistry" },
      { id: "C_T1_1_Q1", type: "quiz", title: "⚡ Quiz 1.1: Scientific Method & Chemical Measurements" },

      // 1.2 Atomic Theory & Subatomic Particles
      { id: "C_T1_2_L1", type: "lesson", title: "1.2.1 Fundamental Laws of Chemical Reactions" },
      { id: "C_T1_2_L2", type: "lesson", title: "1.2.2 Dalton’s Atomic Theory vs. Modern Atomic Theory" },
      { id: "C_T1_2_L3", type: "lesson", title: "1.2.3 Discovery of Subatomic Particles, Atomic Mass, and Isotopes" },
      { id: "C_T1_2_Q1", type: "quiz", title: "⚡ Quiz 1.2: Atomic Theory, Laws & Isotopes" },

      // 1.3 Quantum Mechanics & Electronic Configuration
      { id: "C_T1_3_L1", type: "lesson", title: "1.3.1 Electromagnetic Radiation, Quantum Theory, and Atomic Spectra" },
      { id: "C_T1_3_L2", type: "lesson", title: "1.3.2 The Bohr Model, Wave-Particle Duality, and Heisenberg’s Uncertainty Principle" },
      { id: "C_T1_3_L3", type: "lesson", title: "1.3.3 Quantum Numbers, Shapes of Atomic Orbitals, and Ground State Electronic Configurations" },
      { id: "C_T1_3_Q1", type: "quiz", title: "⚡ Quiz 1.3: Quantum Numbers & Electron Configurations" },

      { id: "C_T1_TEST", type: "test", title: "🏆 Track 1 Mastery Test: Foundations, Measurement & Atomic Structure" },

      // ==================== TRACK 2: THE PERIODIC TABLE & CHEMICAL BONDING ====================
      // 2.1 Periodic Classification & Trends
      { id: "C_T2_1_L1", type: "lesson", title: "2.1.1 Historical Development and the Modern Periodic Table" },
      { id: "C_T2_1_L2", type: "lesson", title: "2.1.2 Classification of Elements and Major Periodic Trends (Atomic Radius, Ionization Energy, Electronegativity)" },
      { id: "C_T2_1_Q1", type: "quiz", title: "⚡ Quiz 2.1: Periodic Table & Periodic Trends" },

      // 2.2 Chemical Bonding & Molecular Geometry
      { id: "C_T2_2_L1", type: "lesson", title: "2.2.1 The Octet Rule, Lewis Electron-Dot Symbols, and Ionic Bonding" },
      { id: "C_T2_2_L2", type: "lesson", title: "2.2.2 Covalent Bonding, Molecular Geometry (VSEPR), and Intermolecular Forces" },
      { id: "C_T2_2_L3", type: "lesson", title: "2.2.3 Metallic Bonding (Electron-Sea Model) and Types of Crystals" },
      { id: "C_T2_2_Q1", type: "quiz", title: "⚡ Quiz 2.2: Ionic, Covalent & Metallic Bonding" },

      // 2.3 Advanced Bonding Theories
      { id: "C_T2_3_L1", type: "lesson", title: "2.3.1 Valence Bond (VB) Theory and Hybridization" },
      { id: "C_T2_3_L2", type: "lesson", title: "2.3.2 Molecular Orbital Theory (MOT)" },
      { id: "C_T2_3_Q1", type: "quiz", title: "⚡ Quiz 2.3: Hybridization & Molecular Orbitals" },

      { id: "C_T2_TEST", type: "test", title: "🏆 Track 2 Mastery Test: The Periodic Table & Chemical Bonding" },

      // ==================== TRACK 3: STATES OF MATTER & SOLUTIONS ====================
      // 3.1 Physical States of Matter & Gas Laws
      { id: "C_T3_1_L1", type: "lesson", title: "3.1.1 Kinetic Molecular Theory of Matter" },
      { id: "C_T3_1_L2", type: "lesson", title: "3.1.2 The Gaseous State and the Gas Laws (Boyle’s, Charles’, Ideal Gas Law)" },
      { id: "C_T3_1_L3", type: "lesson", title: "3.1.3 Properties and Energy Changes in Liquids and Solids" },
      { id: "C_T3_1_Q1", type: "quiz", title: "⚡ Quiz 3.1: States of Matter & Gas Laws" },

      // 3.2 Mixtures & Solutions
      { id: "C_T3_2_L1", type: "lesson", title: "3.2.1 Heterogeneous and Homogeneous Mixtures and the Solution Process" },
      { id: "C_T3_2_L2", type: "lesson", title: "3.2.2 Solubility as an Equilibrium Process" },
      { id: "C_T3_2_L3", type: "lesson", title: "3.2.3 Concentration Units (Molarity, Molality, Mole Fraction) and Preparation of Solutions" },
      { id: "C_T3_2_L4", type: "lesson", title: "3.2.4 Solution Stoichiometry and Reactions in Solution" },
      { id: "C_T3_2_Q1", type: "quiz", title: "⚡ Quiz 3.2: Solutions, Concentration & Solution Stoichiometry" },

      { id: "C_T3_TEST", type: "test", title: "🏆 Track 3 Mastery Test: States of Matter & Solutions" },

      // ==================== TRACK 4: STOICHIOMETRY, KINETICS & CHEMICAL EQUILIBRIUM ====================
      // 4.1 Chemical Reactions & Stoichiometry
      { id: "C_T4_1_L1", type: "lesson", title: "4.1.1 Balancing Chemical Equations and Types of Chemical Reactions" },
      { id: "C_T4_1_L2", type: "lesson", title: "4.1.2 The Mole Concept, Molecular/Formula Masses, and Chemical Formulas" },
      { id: "C_T4_1_L3", type: "lesson", title: "4.1.3 Quantitative Stoichiometry (Limiting Reactants & Percentage Yield)" },
      { id: "C_T4_1_Q1", type: "quiz", title: "⚡ Quiz 4.1: Chemical Equations, Moles & Stoichiometry" },

      // 4.2 Chemical Kinetics
      { id: "C_T4_2_L1", type: "lesson", title: "4.2.1 Rate of a Chemical Reaction" },
      { id: "C_T4_2_L2", type: "lesson", title: "4.2.2 Factors Affecting Reaction Rates" },
      { id: "C_T4_2_Q1", type: "quiz", title: "⚡ Quiz 4.2: Reaction Rates & Kinetics" },

      // 4.3 Chemical Equilibrium
      { id: "C_T4_3_L1", type: "lesson", title: "4.3.1 Reversible Reactions and Attainment of Equilibrium" },
      { id: "C_T4_3_L2", type: "lesson", title: "4.3.2 Equilibrium Expressions and Constants (Kc and Kp)" },
      { id: "C_T4_3_L3", type: "lesson", title: "4.3.3 Le Chatelier’s Principle and Industrial Equilibrium Applications" },
      { id: "C_T4_3_Q1", type: "quiz", title: "⚡ Quiz 4.3: Equilibrium Constants & Le Chatelier’s Principle" },

      { id: "C_T4_TEST", type: "test", title: "🏆 Track 4 Mastery Test: Stoichiometry, Kinetics & Chemical Equilibrium" },

      // ==================== TRACK 5: ACIDS, BASES & SALTS ====================
      // 5.1 Inorganic Compounds: Oxides, Acids, Bases & Salts
      { id: "C_T5_1_L1", type: "lesson", title: "5.1.1 Classification and Properties of Oxides" },
      { id: "C_T5_1_L2", type: "lesson", title: "5.1.2 Properties and Reactions of Acids, Bases, and Salts" },
      { id: "C_T5_1_Q1", type: "quiz", title: "⚡ Quiz 5.1: Oxides, Acids, Bases & Salts" },

      // 5.2 Acid-Base Concepts & Equilibria
      { id: "C_T5_2_L1", type: "lesson", title: "5.2.1 Arrhenius, Brønsted-Lowry, and Lewis Acid-Base Theories" },
      { id: "C_T5_2_L2", type: "lesson", title: "5.2.2 Ionization of Water (Kw), pH, and Measures of Acid/Base Strength (Ka, Kb)" },
      { id: "C_T5_2_Q1", type: "quiz", title: "⚡ Quiz 5.2: Acid-Base Theories, pH & Dissociation Constants" },

      // 5.3 Buffers, Salt Hydrolysis & Titrations
      { id: "C_T5_3_L1", type: "lesson", title: "5.3.1 The Common Ion Effect and Buffer Solutions" },
      { id: "C_T5_3_L2", type: "lesson", title: "5.3.2 Hydrolysis of Salts" },
      { id: "C_T5_3_L3", type: "lesson", title: "5.3.3 Acid-Base Indicators, Equivalents, and Titrations" },
      { id: "C_T5_3_Q1", type: "quiz", title: "⚡ Quiz 5.3: Buffers, Salt Hydrolysis & Titrations" },

      { id: "C_T5_TEST", type: "test", title: "🏆 Track 5 Mastery Test: Acids, Bases & Salts" },

      // ==================== TRACK 6: ELECTROCHEMISTRY ====================
      // 6.1 Oxidation-Reduction (Redox) Reactions
      { id: "C_T6_1_L1", type: "lesson", title: "6.1.1 Oxidation Numbers, Oxidation, and Reduction" },
      { id: "C_T6_1_L2", type: "lesson", title: "6.1.2 Balancing Redox Reactions" },
      { id: "C_T6_1_Q1", type: "quiz", title: "⚡ Quiz 6.1: Oxidation Numbers & Balancing Redox Reactions" },

      // 6.2 Voltaic (Galvanic) Cells
      { id: "C_T6_2_L1", type: "lesson", title: "6.2.1 Energy Changes in Electrochemistry" },
      { id: "C_T6_2_L2", type: "lesson", title: "6.2.2 Construction, Cell Potential, and Operation of Voltaic Cells" },
      { id: "C_T6_2_Q1", type: "quiz", title: "⚡ Quiz 6.2: Voltaic Cells & Cell Potentials" },

      // 6.3 Electrolysis & Faraday’s Laws
      { id: "C_T6_3_L1", type: "lesson", title: "6.3.1 Electrolytic Cells, Preferential Discharge, and Electrolysis of Aqueous Solutions" },
      { id: "C_T6_3_L2", type: "lesson", title: "6.3.2 Quantitative Electrolysis: Faraday’s First and Second Laws" },
      { id: "C_T6_3_L3", type: "lesson", title: "6.3.3 Industrial Applications of Electrolysis" },
      { id: "C_T6_3_Q1", type: "quiz", title: "⚡ Quiz 6.3: Electrolysis & Faraday’s Laws" },

      { id: "C_T6_TEST", type: "test", title: "🏆 Track 6 Mastery Test: Electrochemistry" },

      // ==================== TRACK 7: ORGANIC CHEMISTRY (HYDROCARBONS & OXYGEN-CONTAINING COMPOUNDS) ====================
      // 7.1 Hydrocarbons & Natural Sources
      { id: "C_T7_1_L1", type: "lesson", title: "7.1.1 Saturated Hydrocarbons: Alkanes" },
      { id: "C_T7_1_L2", type: "lesson", title: "7.1.2 Unsaturated Hydrocarbons: Alkenes and Alkynes" },
      { id: "C_T7_1_L3", type: "lesson", title: "7.1.3 Aromatic Hydrocarbons: Benzene and Natural Sources of Hydrocarbons" },
      { id: "C_T7_1_Q1", type: "quiz", title: "⚡ Quiz 7.1: Alkanes, Alkenes, Alkynes & Aromatics" },

      // 7.2 Alcohols, Ethers, Aldehydes & Ketones
      { id: "C_T7_2_L1", type: "lesson", title: "7.2.1 Classification, Nomenclature, Properties, Preparation, and Reactions of Alcohols and Ethers" },
      { id: "C_T7_2_L2", type: "lesson", title: "7.2.2 Nomenclature and Physical Properties of Aldehydes and Ketones" },
      { id: "C_T7_2_Q1", type: "quiz", title: "⚡ Quiz 7.2: Alcohols, Ethers, Aldehydes & Ketones" },

      // 7.3 Carboxylic Acids, Esters, Fats & Oils
      { id: "C_T7_3_L1", type: "lesson", title: "7.3.1 Nomenclature, Properties, Preparation, and Uses of Carboxylic Acids and Fatty Acids" },
      { id: "C_T7_3_L2", type: "lesson", title: "7.3.2 Sources, Nomenclature, Preparation, and Reactions of Esters" },
      { id: "C_T7_3_L3", type: "lesson", title: "7.3.3 Structure, Properties, Hardening, and Rancidity of Fats and Oils" },
      { id: "C_T7_3_Q1", type: "quiz", title: "⚡ Quiz 7.3: Carboxylic Acids, Esters, Fats & Oils" },

      { id: "C_T7_TEST", type: "test", title: "🏆 Track 7 Mastery Test: Organic Chemistry" },

      // ==================== TRACK 8: POLYMERS & MATERIALS ====================
      // 8.1 Polymers & Polymerization
      { id: "C_T8_1_L1", type: "lesson", title: "8.1.1 Introduction to Monomers and Polymers" },
      { id: "C_T8_1_L2", type: "lesson", title: "8.1.2 Addition and Condensation Polymerization Reactions" },
      { id: "C_T8_1_L3", type: "lesson", title: "8.1.3 Classification of Natural and Synthetic Polymers (Plastics, Rubbers, Fibers)" },
      { id: "C_T8_1_Q1", type: "quiz", title: "⚡ Quiz 8.1: Monomers, Polymerization & Polymer Types" },

      { id: "C_T8_TEST", type: "test", title: "🏆 Track 8 Mastery Test: Polymers & Materials" },

      // ==================== TRACK 9: INDUSTRIAL & ENVIRONMENTAL CHEMISTRY ====================
      // 9.1 Metals, Nonmetals & Industrial Manufacturing
      { id: "C_T9_1_L1", type: "lesson", title: "9.1.1 General Properties and Extraction/Production of Important Metals and Nonmetals" },
      { id: "C_T9_1_L2", type: "lesson", title: "9.1.2 Industrial Production of Ammonia, Nitric Acid, Sulfuric Acid, Fertilizers, Pesticides, Sodium Carbonate, and Sodium Hydroxide" },
      { id: "C_T9_1_L3", type: "lesson", title: "9.1.3 Ethiopian Manufacturing Industries (Glass, Ceramics, Cement, Sugar, Paper, Tannery, Ethanol, Soap & Detergents)" },
      { id: "C_T9_1_Q1", type: "quiz", title: "⚡ Quiz 9.1: Metallurgy & Chemical Manufacturing" },

      // 9.2 Environmental & Green Chemistry
      { id: "C_T9_2_L1", type: "lesson", title: "9.2.1 Components of the Environment and Natural Biogeochemical Cycles" },
      { id: "C_T9_2_L2", type: "lesson", title: "9.2.2 Air, Water, and Land Pollution" },
      { id: "C_T9_2_L3", type: "lesson", title: "9.2.3 Global Warming, Climate Change, and Greenhouse Gases" },
      { id: "C_T9_2_L4", type: "lesson", title: "9.2.4 Principles of Green Chemistry and Cleaner Production" },
      { id: "C_T9_2_Q1", type: "quiz", title: "⚡ Quiz 9.2: Pollution, Climate Change & Green Chemistry" },

      { id: "C_T9_TEST", type: "test", title: "🏆 Track 9 Mastery Test: Industrial & Environmental Chemistry" },
    ]
  },
  Biology: {
    lessons: [
      // ==================== TRACK 1: FOUNDATIONS, CLASSIFICATION & MICROORGANISMS ====================
      // 1.1 Introduction, Scientific Method & Tools
      { id: "B_T1_1_L1", type: "lesson", title: "1.1.1 Sub-fields of Biology, Scientific Method, and Laboratory Safety" },
      { id: "B_T1_1_L2", type: "lesson", title: "1.1.2 Light Microscope and Biologist’s Tools" },
      { id: "B_T1_1_L3", type: "lesson", title: "1.1.3 Biology, Technology, Biotechnology, and Ethical Issues" },
      { id: "B_T1_1_Q1", type: "quiz", title: "⚡ Quiz 1.1: Scientific Method, Tools & Biotechnology" },

      // 1.2 Classification of Living Organisms
      { id: "B_T1_2_L1", type: "lesson", title: "1.2.1 Characteristics of Living Things and Taxonomic Hierarchies" },
      { id: "B_T1_2_L2", type: "lesson", title: "1.2.2 Linnaean Nomenclature and the Five-Kingdom System" },
      { id: "B_T1_2_Q1", type: "quiz", title: "⚡ Quiz 1.2: Taxonomy & The Five Kingdoms" },

      // 1.3 Microorganisms & Infectious Diseases
      { id: "B_T1_3_L1", type: "lesson", title: "1.3.1 Eubacteria, Archaea, Fungi, Protozoa, and Viruses" },
      { id: "B_T1_3_L2", type: "lesson", title: "1.3.2 Normal Microbiota, Disease Transmission, Prevention, and Control" },
      { id: "B_T1_3_L3", type: "lesson", title: "1.3.3 Beneficial Uses of Microorganisms" },
      { id: "B_T1_3_Q1", type: "quiz", title: "⚡ Quiz 1.3: Microorganisms & Disease Control" },

      { id: "B_T1_TEST", type: "test", title: "🏆 Track 1 Mastery Test: Foundations, Classification & Microorganisms" },

      // ==================== TRACK 2: CELL BIOLOGY, BIOCHEMISTRY & CELLULAR ENERGETICS ====================
      // 2.1 Biochemical Molecules
      { id: "B_T2_1_L1", type: "lesson", title: "2.1.1 Inorganic Molecules (Water and Ions)" },
      { id: "B_T2_1_L2", type: "lesson", title: "2.1.2 Organic Molecules (Carbohydrates, Lipids, Proteins, Nucleic Acids)" },
      { id: "B_T2_1_Q1", type: "quiz", title: "⚡ Quiz 2.1: Inorganic & Organic Biomolecules" },

      // 2.2 Cell Structure, Function & Transport
      { id: "B_T2_2_L1", type: "lesson", title: "2.2.1 Cell Theory, Prokaryotic vs. Eukaryotic Cells, and Plant vs. Animal Cells" },
      { id: "B_T2_2_L2", type: "lesson", title: "2.2.2 Cell Organelles and Membrane Transport (Passive & Active Transport)" },
      { id: "B_T2_2_Q1", type: "quiz", title: "⚡ Quiz 2.2: Cell Organelles & Membrane Transport" },

      // 2.3 Enzymes & Cellular Metabolism
      { id: "B_T2_3_L1", type: "lesson", title: "2.3.1 Enzyme Structure, Function, and Factors Affecting Enzyme Activity" },
      { id: "B_T2_3_L2", type: "lesson", title: "2.3.2 Cellular Metabolism Overview" },
      { id: "B_T2_3_Q1", type: "quiz", title: "⚡ Quiz 2.3: Enzymes & Metabolism" },

      // 2.4 Photosynthesis & Cellular Respiration
      { id: "B_T2_4_L1", type: "lesson", title: "2.4.1 Photosynthetic Apparatus, Pigments, Light-Dependent Reactions, and Calvin Cycle" },
      { id: "B_T2_4_L2", type: "lesson", title: "2.4.2 Aerobic and Anaerobic Cellular Respiration (Glycolysis, Krebs Cycle, ETC)" },
      { id: "B_T2_4_Q1", type: "quiz", title: "⚡ Quiz 2.4: Photosynthesis & Cellular Respiration" },

      { id: "B_T2_TEST", type: "test", title: "🏆 Track 2 Mastery Test: Cell Biology, Biochemistry & Cellular Energetics" },

      // ==================== TRACK 3: CELL DIVISION & GENETICS ====================
      // 3.1 The Cell Cycle & Cell Division
      { id: "B_T3_1_L1", type: "lesson", title: "3.1.1 The Cell Cycle and Mitosis" },
      { id: "B_T3_1_L2", type: "lesson", title: "3.1.2 Meiosis and Gamete Formation" },
      { id: "B_T3_1_Q1", type: "quiz", title: "⚡ Quiz 3.1: Cell Cycle, Mitosis & Meiosis" },

      // 3.2 Molecular Genetics
      { id: "B_T3_2_L1", type: "lesson", title: "3.2.1 Structure and Function of DNA and RNA" },
      { id: "B_T3_2_L2", type: "lesson", title: "3.2.2 DNA Replication and Protein Synthesis (Transcription & Translation)" },
      { id: "B_T3_2_Q1", type: "quiz", title: "⚡ Quiz 3.2: DNA, RNA & Protein Synthesis" },

      // 3.3 Mendelian & Non-Mendelian Inheritance
      { id: "B_T3_3_L1", type: "lesson", title: "3.3.1 Monohybrid, Dihybrid, and Test Crosses" },
      { id: "B_T3_3_L2", type: "lesson", title: "3.3.2 Co-dominance, Incomplete Dominance, Multiple Alleles, Rh Factor, and Sex-Linked Inheritance" },
      { id: "B_T3_3_Q1", type: "quiz", title: "⚡ Quiz 3.3: Patterns of Inheritance" },

      // 3.4 Applied Genetics & Biotechnology
      { id: "B_T3_4_L1", type: "lesson", title: "3.4.1 Human Pedigree Analysis, Genetic Disorders, Testing, and Gene Therapy" },
      { id: "B_T3_4_L2", type: "lesson", title: "3.4.2 Plant/Animal Breeding and Introduction to Bioinformatics" },
      { id: "B_T3_4_Q1", type: "quiz", title: "⚡ Quiz 3.4: Pedigrees, Disorders & Genetic Engineering" },

      { id: "B_T3_TEST", type: "test", title: "🏆 Track 3 Mastery Test: Cell Division & Genetics" },

      // ==================== TRACK 4: PLANT BIOLOGY ====================
      // 4.1 Plant Structure, Transport & Response
      { id: "B_T4_1_L1", type: "lesson", title: "4.1.1 Flowering vs. Non-Flowering Plants" },
      { id: "B_T4_1_L2", type: "lesson", title: "4.1.2 Internal Structure of Leaf, Stem, and Root" },
      { id: "B_T4_1_L3", type: "lesson", title: "4.1.3 Transport Mechanisms in Plants (Xylem & Phloem) and Plant Responses" },
      { id: "B_T4_1_Q1", type: "quiz", title: "⚡ Quiz 4.1: Plant Anatomy, Transport & Responses" },

      // 4.2 Plant Reproduction & Medicinal Plants
      { id: "B_T4_2_L1", type: "lesson", title: "4.2.1 Asexual (Vegetative) and Sexual Reproduction in Flowering Plants" },
      { id: "B_T4_2_L2", type: "lesson", title: "4.2.2 Pollination, Seed Structure, Dispersal, and Germination" },
      { id: "B_T4_2_L3", type: "lesson", title: "4.2.3 Medicinal Plants" },
      { id: "B_T4_2_Q1", type: "quiz", title: "⚡ Quiz 4.2: Plant Reproduction & Seeds" },

      { id: "B_T4_TEST", type: "test", title: "🏆 Track 4 Mastery Test: Plant Biology" },

      // ==================== TRACK 5: ANIMAL BIOLOGY & BEHAVIOR ====================
      // 5.1 Animal Diversity & Reproduction
      { id: "B_T5_1_L1", type: "lesson", title: "5.1.1 Characteristics of Invertebrates and Vertebrates" },
      { id: "B_T5_1_L2", type: "lesson", title: "5.1.2 Reproduction in Animals (Insects/Metamorphosis, Frogs, Crocodiles, Birds, Mammals)" },
      { id: "B_T5_1_L3", type: "lesson", title: "5.1.3 Economic Importance of Insects" },
      { id: "B_T5_1_Q1", type: "quiz", title: "⚡ Quiz 5.1: Animal Diversity & Reproductive Strategies" },

      // 5.2 Animal Behavior
      { id: "B_T5_2_L1", type: "lesson", title: "5.2.1 Innate vs. Learned Behavior" },
      { id: "B_T5_2_L2", type: "lesson", title: "5.2.2 Types of Animal Behavior" },
      { id: "B_T5_2_Q1", type: "quiz", title: "⚡ Quiz 5.2: Animal Behavior" },

      { id: "B_T5_TEST", type: "test", title: "🏆 Track 5 Mastery Test: Animal Biology & Behavior" },

      // ==================== TRACK 6: HUMAN ANATOMY & PHYSIOLOGY (PART 1: MAINTENANCE SYSTEMS) ====================
      // 6.1 Nutrition & The Digestive System
      { id: "B_T6_1_L1", type: "lesson", title: "6.1.1 Nutrients, Balanced Diets, Malnutrition, and Deficiency Diseases" },
      { id: "B_T6_1_L2", type: "lesson", title: "6.1.2 Human Digestive System Structure and Function" },
      { id: "B_T6_1_Q1", type: "quiz", title: "⚡ Quiz 6.1: Nutrition & Digestion" },

      // 6.2 Circulatory, Lymphatic & Immune Systems
      { id: "B_T6_2_L1", type: "lesson", title: "6.2.1 Heart, Blood Vessels, Blood Donation, and Lymphatic System" },
      { id: "B_T6_2_L2", type: "lesson", title: "6.2.2 The Immune System and Circulatory/Lymphatic Diseases" },
      { id: "B_T6_2_Q1", type: "quiz", title: "⚡ Quiz 6.2: Circulation, Lymphatics & Immunity" },

      // 6.3 Respiratory & Excretory Systems (Homeostasis)
      { id: "B_T6_3_L1", type: "lesson", title: "6.3.1 Human Breathing System and Gas Exchange" },
      { id: "B_T6_3_L2", type: "lesson", title: "6.3.2 Human Urinary System, Kidney Function, and Homeostasis" },
      { id: "B_T6_3_Q1", type: "quiz", title: "⚡ Quiz 6.3: Respiration, Kidneys & Homeostasis" },

      { id: "B_T6_TEST", type: "test", title: "🏆 Track 6 Mastery Test: Human Maintenance Systems" },

      // ==================== TRACK 7: HUMAN ANATOMY & PHYSIOLOGY (PART 2: CONTROL, MOVEMENT & REPRODUCTION) ====================
      // 7.1 The Musculoskeletal System
      { id: "B_T7_1_L1", type: "lesson", title: "7.1.1 Axial and Appendicular Skeletons and Joints" },
      { id: "B_T7_1_L2", type: "lesson", title: "7.1.2 Muscle Types and Mechanism of Skeletal Muscle Contraction" },
      { id: "B_T7_1_Q1", type: "quiz", title: "⚡ Quiz 7.1: Bones, Joints & Muscles" },

      // 7.2 Nervous System, Sense Organs & Endocrine System
      { id: "B_T7_2_L1", type: "lesson", title: "7.2.1 Neurons, Nerve Impulse Transmission, Neurotransmitters, CNS/PNS, and Reflex Actions" },
      { id: "B_T7_2_L2", type: "lesson", title: "7.2.2 Sense Organs (Eye, Ear, Skin, Tongue, Nose)" },
      { id: "B_T7_2_L3", type: "lesson", title: "7.2.3 Endocrine Glands, Hormones, and Substance/Drug Abuse Effects" },
      { id: "B_T7_2_Q1", type: "quiz", title: "⚡ Quiz 7.2: Nervous System, Senses & Hormones" },

      // 7.3 Human Reproduction & Reproductive Health
      { id: "B_T7_3_L1", type: "lesson", title: "7.3.1 Male and Female Reproductive Systems, Gametogenesis, and Menstrual Cycle Feedback" },
      { id: "B_T7_3_L2", type: "lesson", title: "7.3.2 Fertilization, Pregnancy, Contraceptives, Family Planning, and STIs" },
      { id: "B_T7_3_Q1", type: "quiz", title: "⚡ Quiz 7.3: Human Reproduction & Health" },

      { id: "B_T7_TEST", type: "test", title: "🏆 Track 7 Mastery Test: Control, Movement & Reproduction" },

      // ==================== TRACK 8: EVOLUTION ====================
      // 8.1 Theories & Mechanisms of Evolution
      { id: "B_T8_1_L1", type: "lesson", title: "8.1.1 Origin of Life, Theories of Evolution, and Evidence for Evolution" },
      { id: "B_T8_1_L2", type: "lesson", title: "8.1.2 Natural Selection, Mutation, Genetic Drift, and Gene Flow" },
      { id: "B_T8_1_Q1", type: "quiz", title: "⚡ Quiz 8.1: Theories & Mechanisms of Evolution" },

      // 8.2 Human Evolution & Extinction
      { id: "B_T8_2_L1", type: "lesson", title: "8.2.1 Human Evolution and Ethiopian Anthropological Discoveries" },
      { id: "B_T8_2_L2", type: "lesson", title: "8.2.2 Causes of Species Extinction" },
      { id: "B_T8_2_Q1", type: "quiz", title: "⚡ Quiz 8.2: Human Evolution & Extinction" },

      { id: "B_T8_TEST", type: "test", title: "🏆 Track 8 Mastery Test: Evolution" },

      // ==================== TRACK 9: ECOLOGY, POPULATION & CLIMATE CHANGE ====================
      // 9.1 Ecosystems & Biogeochemical Cycles
      { id: "B_T9_1_L1", type: "lesson", title: "9.1.1 Biotic/Abiotic Components, Biomes, Ecological Succession, Food Chains, and Energy Flow" },
      { id: "B_T9_1_L2", type: "lesson", title: "9.1.2 Carbon, Nitrogen, and Phosphorus Cycles" },
      { id: "B_T9_1_Q1", type: "quiz", title: "⚡ Quiz 9.1: Ecosystems & Nutrient Cycles" },

      // 9.2 Population Dynamics & Conservation
      { id: "B_T9_2_L1", type: "lesson", title: "9.2.1 Population Size, Density, Growth Models, and Regulation" },
      { id: "B_T9_2_L2", type: "lesson", title: "9.2.2 Renewable vs. Non-Renewable Resources, Conservation, and Food Security" },
      { id: "B_T9_2_Q1", type: "quiz", title: "⚡ Quiz 9.2: Populations & Resource Conservation" },

      // 9.3 Human Impact & Climate Change
      { id: "B_T9_3_L1", type: "lesson", title: "9.3.1 Pollution, Ozone Depletion, Acid Rain, Biodiversity Loss, and Bioaccumulation" },
      { id: "B_T9_3_L2", type: "lesson", title: "9.3.2 Climate Change Causes, Effects, and International Conventions (UNFCCC, Kyoto Protocol)" },
      { id: "B_T9_3_Q1", type: "quiz", title: "⚡ Quiz 9.3: Environmental Impact & Climate Change" },

      { id: "B_T9_TEST", type: "test", title: "🏆 Track 9 Mastery Test: Ecology, Population & Climate Change" },
    ]
  },
  English: {
    tracks: [
      {
        id: "english-track-1",
        title: "Track 1: Grammar & Sentence Structure",
        items: [
          // 1.1 Verb Tenses & Aspect
          { id: "E_T1_1_L1", type: "lesson", title: "1.1.1 Simple, Continuous, Perfect, and Perfect Continuous Tenses" },
          { id: "E_T1_1_L2", type: "lesson", title: "1.1.2 Regular and Irregular Verb Forms" },
          { id: "E_T1_1_Q1", type: "quiz", title: "⚡ Quiz 1.1: Verb Tenses, Aspect & Irregular Verbs" },

          // 1.2 Voice, Mood & Conditionals
          { id: "E_T1_2_L1", type: "lesson", title: "1.2.1 Active and Passive Voice" },
          { id: "E_T1_2_L2", type: "lesson", title: "1.2.2 Conditional Sentences (Zero, First, Second, Third, and Mixed Conditionals)" },
          { id: "E_T1_2_L3", type: "lesson", title: "1.2.3 Direct and Indirect (Reported) Speech" },
          { id: "E_T1_2_Q1", type: "quiz", title: "⚡ Quiz 1.2: Passive Voice, Conditionals & Reported Speech" },

          // 1.3 Clauses, Phrases & Sentence Types
          { id: "E_T1_3_L1", type: "lesson", title: "1.3.1 Relative Clauses (Defining and Non-Defining)" },
          { id: "E_T1_3_L2", type: "lesson", title: "1.3.2 Adverbial Clauses (Time, Reason, Purpose, Contrast, Result)" },
          { id: "E_T1_3_L3", type: "lesson", title: "1.3.3 Simple, Compound, Complex, and Compound-Complex Sentences" },
          { id: "E_T1_3_Q1", type: "quiz", title: "⚡ Quiz 1.3: Clauses & Sentence Structure" },

          // 1.4 Modals, Prepositions & Determiners
          { id: "E_T1_4_L1", type: "lesson", title: "1.4.1 Modal Auxiliaries (Ability, Obligation, Permission, Deduction)" },
          { id: "E_T1_4_L2", type: "lesson", title: "1.4.2 Articles, Quantifiers, and Prepositions" },
          { id: "E_T1_4_Q1", type: "quiz", title: "⚡ Quiz 1.4: Modals, Articles & Prepositions" },

          { id: "E_T1_TEST", type: "test", title: "🏆 Track 1 Mastery Test: Grammar & Sentence Structure" },
        ],
      },
      {
        id: "english-track-2",
        title: "Track 2: Vocabulary & Word Formation",
        items: [
          // 2.1 Word Building & Morphology
          { id: "E_T2_1_L1", type: "lesson", title: "2.1.1 Prefixes, Suffixes, and Root Words" },
          { id: "E_T2_1_L2", type: "lesson", title: "2.1.2 Compound Words and Word Families" },
          { id: "E_T2_1_Q1", type: "quiz", title: "⚡ Quiz 2.1: Prefixes, Suffixes & Word Families" },

          // 2.2 Contextual Vocabulary & Semantics
          { id: "E_T2_2_L1", type: "lesson", title: "2.2.1 Synonyms, Antonyms, Homonyms, and Context Clues" },
          { id: "E_T2_2_L2", type: "lesson", title: "2.2.2 Denotation vs. Connotation" },
          { id: "E_T2_2_Q1", type: "quiz", title: "⚡ Quiz 2.2: Context Clues, Synonyms & Semantics" },

          // 2.3 Idioms, Collocations & Phrasal Verbs
          { id: "E_T2_3_L1", type: "lesson", title: "2.3.1 Common Phrasal Verbs" },
          { id: "E_T2_3_L2", type: "lesson", title: "2.3.2 Academic and Thematic Collocations" },
          { id: "E_T2_3_Q1", type: "quiz", title: "⚡ Quiz 2.3: Phrasal Verbs, Idioms & Collocations" },

          { id: "E_T2_TEST", type: "test", title: "🏆 Track 2 Mastery Test: Vocabulary & Word Formation" },
        ],
      },
      {
        id: "english-track-3",
        title: "Track 3: Reading Comprehension & Critical Analysis",
        items: [
          // 3.1 Foundational Reading Strategies
          { id: "E_T3_1_L1", type: "lesson", title: "3.1.1 Skimming for Main Ideas and Scanning for Specific Details" },
          { id: "E_T3_1_L2", type: "lesson", title: "3.1.2 Identifying Topic Sentences and Supporting Details" },
          { id: "E_T3_1_Q1", type: "quiz", title: "⚡ Quiz 3.1: Skimming, Scanning & Main Ideas" },

          // 3.2 Inference & Textual Analysis
          { id: "E_T3_2_L1", type: "lesson", title: "3.2.1 Making Inferences and Drawing Conclusions" },
          { id: "E_T3_2_L2", type: "lesson", title: "3.2.2 Identifying Author’s Purpose, Tone, and Point of View" },
          { id: "E_T3_2_L3", type: "lesson", title: "3.2.3 Fact vs. Opinion and Cause-and-Effect Relationships" },
          { id: "E_T3_2_Q1", type: "quiz", title: "⚡ Quiz 3.2: Inferences, Tone & Textual Relationships" },

          // 3.3 Academic & Exam Passage Mastery
          { id: "E_T3_3_L1", type: "lesson", title: "3.3.1 Analyzing Expository, Argumentative, Narrative, and Descriptive Passages" },
          { id: "E_T3_3_L2", type: "lesson", title: "3.3.2 Summarizing and Paraphrasing Complex Texts" },
          { id: "E_T3_3_Q1", type: "quiz", title: "⚡ Quiz 3.3: Full Matric-Style Reading Passages" },

          { id: "E_T3_TEST", type: "test", title: "🏆 Track 3 Mastery Test: Reading Comprehension & Critical Analysis" },
        ],
      },
      {
        id: "english-track-4",
        title: "Track 4: Writing Mastery",
        items: [
          // 4.1 Mechanics & Paragraph Construction
          { id: "E_T4_1_L1", type: "lesson", title: "4.1.1 Punctuation, Capitalization, and Spelling Rules" },
          { id: "E_T4_1_L2", type: "lesson", title: "4.1.2 Writing Cohesive Paragraphs (Topic, Supporting, and Concluding Sentences)" },
          { id: "E_T4_1_Q1", type: "quiz", title: "⚡ Quiz 4.1: Punctuation, Mechanics & Paragraph Structure" },

          // 4.2 Essay Writing
          { id: "E_T4_2_L1", type: "lesson", title: "4.2.1 Narrative & Descriptive Essays" },
          { id: "E_T4_2_L2", type: "lesson", title: "4.2.2 Expository & Argumentative/Persuasive Essays" },
          { id: "E_T4_2_Q1", type: "quiz", title: "⚡ Quiz 4.2: Essay Organization, Thesis & Transitions" },

          // 4.3 Functional & Academic Writing
          { id: "E_T4_3_L1", type: "lesson", title: "4.3.1 Formal and Informal Letter Writing" },
          { id: "E_T4_3_L2", type: "lesson", title: "4.3.2 Report Writing, Summaries, and Note-Taking" },
          { id: "E_T4_3_Q1", type: "quiz", title: "⚡ Quiz 4.3: Letters, Reports & Summaries" },

          { id: "E_T4_TEST", type: "test", title: "🏆 Track 4 Mastery Test: Writing Mastery" },
        ],
      },
      {
        id: "english-track-5",
        title: "Track 5: Listening & Speaking Skills",
        items: [
          // 5.1 Academic Listening
          { id: "E_T5_1_L1", type: "lesson", title: "5.1.1 Listening for Gist, Specific Information, and Signpost Language" },
          { id: "E_T5_1_L2", type: "lesson", title: "5.1.2 Note-Taking from Lectures and Discussions" },
          { id: "E_T5_1_Q1", type: "quiz", title: "⚡ Quiz 5.1: Listening Comprehension & Signpost Clues" },

          // 5.2 Oral Communication & Presentation
          { id: "E_T5_2_L1", type: "lesson", title: "5.2.1 Pronunciation, Word Stress, and Intonation" },
          { id: "E_T5_2_L2", type: "lesson", title: "5.2.2 Asking for/Giving Information, Expressing Opinions, and Agreeing/Disagreeing" },
          { id: "E_T5_2_L3", type: "lesson", title: "5.2.3 Public Speaking, Debates, and Group Discussions" },
          { id: "E_T5_2_Q1", type: "quiz", title: "⚡ Quiz 5.2: Stress, Intonation & Conversational Prompts" },

          { id: "E_T5_TEST", type: "test", title: "🏆 Track 5 Mastery Test: Listening, Speaking & Communicative English" },
        ],
      },
      {
        id: "english-thematic-modules",
        title: "Part II: Consolidated Thematic Modules",
        items: [
          { id: "E_THEME_1", type: "lesson", title: "Theme 1: Study Skills, Time Management & Multilingualism" },
          { id: "E_THEME_1_Q1", type: "quiz", title: "⚡ Theme 1 Practice Quiz" },
          { id: "E_THEME_2", type: "lesson", title: "Theme 2: Urban Living, Population Growth & Migration" },
          { id: "E_THEME_2_Q1", type: "quiz", title: "⚡ Theme 2 Practice Quiz" },
          { id: "E_THEME_3", type: "lesson", title: "Theme 3: National Identity, Patriotism & Civilization" },
          { id: "E_THEME_3_Q1", type: "quiz", title: "⚡ Theme 3 Practice Quiz" },
          { id: "E_THEME_4", type: "lesson", title: "Theme 4: Tourism, Cultural Heritage & National Parks" },
          { id: "E_THEME_4_Q1", type: "quiz", title: "⚡ Theme 4 Practice Quiz" },
          { id: "E_THEME_5", type: "lesson", title: "Theme 5: Agriculture, Horticulture & Honey Processing" },
          { id: "E_THEME_5_Q1", type: "quiz", title: "⚡ Theme 5 Practice Quiz" },
          { id: "E_THEME_6", type: "lesson", title: "Theme 6: Natural Resources, Green Economies & Climate Change" },
          { id: "E_THEME_6_Q1", type: "quiz", title: "⚡ Theme 6 Practice Quiz" },
          { id: "E_THEME_7", type: "lesson", title: "Theme 7: Health, Traditional Medicine, Communicable Diseases & Telemedicine" },
          { id: "E_THEME_7_Q1", type: "quiz", title: "⚡ Theme 7 Practice Quiz" },
          { id: "E_THEME_8", type: "lesson", title: "Theme 8: Road Safety & Traffic Accidents" },
          { id: "E_THEME_8_Q1", type: "quiz", title: "⚡ Theme 8 Practice Quiz" },
          { id: "E_THEME_9", type: "lesson", title: "Theme 9: Social Equity, Community Service & Conflict Resolution" },
          { id: "E_THEME_9_Q1", type: "quiz", title: "⚡ Theme 9 Practice Quiz" },
          { id: "E_THEME_10", type: "lesson", title: "Theme 10: Technology, The Internet, Digital Media, AI & Robotics" },
          { id: "E_THEME_10_Q1", type: "quiz", title: "⚡ Theme 10 Practice Quiz" },
        ],
      },
    ],
  },
  "Computer Science": {
    tracks: [
      {
        id: "computer-science-track-1",
        title: "Track 1: Python Foundations & Control Flow",
        items: [
          // 1.1 Variables, Expressions & Data Types
          { id: "CS_T1_1_L1", type: "lesson", title: "1.1.1 How Python Works, Numbers, Strings, and Type Conversion (int(), float(), str())" },
          { id: "CS_T1_1_L2", type: "lesson", title: "1.1.2 Variables, Arithmetic/String Operators, User Input (input()), and Comments" },
          { id: "CS_T1_1_PA1", type: "lesson", title: "💻 Practical Assignment 1.1: Variables, Types & Interactive Calculator" },

          // 1.2 Conditional Execution & Logic
          { id: "CS_T1_2_L1", type: "lesson", title: "1.2.1 Boolean Values, Comparison Operators, and Logical Operators (and, or, not)" },
          { id: "CS_T1_2_L2", type: "lesson", title: "1.2.2 if, elif, else, and Nested Conditionals" },
          { id: "CS_T1_2_L3", type: "lesson", title: "1.2.3 Handling Errors Safely with try and except" },
          { id: "CS_T1_2_PA1", type: "lesson", title: "💻 Practical Assignment 1.2: Grade Evaluator & Safe Input Validator" },

          // 1.3 Loops & Iteration
          { id: "CS_T1_3_L1", type: "lesson", title: "1.3.1 while Loops, break, and continue" },
          { id: "CS_T1_3_L2", type: "lesson", title: "1.3.2 for Loops, range(), and Common Loop Patterns (Counting, Summing, Min/Max)" },
          { id: "CS_T1_3_PA1", type: "lesson", title: "💻 Practical Assignment 1.3: Number Analyzer & Pattern Generator" },

          // 1.4 Functions & Scope
          { id: "CS_T1_4_L1", type: "lesson", title: "1.4.1 Defining Functions (def), Parameters, Arguments, and Return Values" },
          { id: "CS_T1_4_L2", type: "lesson", title: "1.4.2 Local vs. Global Scope, Modules (import), and Recursion Basics" },
          { id: "CS_T1_4_PA1", type: "lesson", title: "💻 Practical Assignment 1.4: Modular Math & Utility Toolkit" },

          { id: "CS_T1_PROJ", type: "lesson", title: "🚀 Track 1 Project: Student Gradebook & CLI Study Tracker" },
        ],
      },
      {
        id: "computer-science-track-2",
        title: "Track 2: Core Data Structures & String Processing",
        items: [
          // 2.1 Strings & Regular Expressions
          { id: "CS_T2_1_L1", type: "lesson", title: "2.1.1 String Indexing, Slicing, Immutability, and Essential String Methods (split(), join(), strip(), f-strings)" },
          { id: "CS_T2_1_L2", type: "lesson", title: "2.1.2 Pattern Matching and Text Extraction with Regular Expressions (re module)" },
          { id: "CS_T2_1_Q1", type: "quiz", title: "⚡ Quiz 2.1: String Manipulation & Regex" },

          // 2.2 Lists & Tuples
          { id: "CS_T2_2_L1", type: "lesson", title: "2.2.1 List Operations, Slicing, Methods (append(), sort(), remove()), and Mutability" },
          { id: "CS_T2_2_L2", type: "lesson", title: "2.2.2 Tuples, Tuple Assignment, zip(), and List Comprehensions" },
          { id: "CS_T2_2_Q1", type: "quiz", title: "⚡ Quiz 2.2: Lists, Tuples & Comprehensions" },

          // 2.3 Dictionaries & Sets
          { id: "CS_T2_3_L1", type: "lesson", title: "2.3.1 Key-Value Mapping, Dictionary Methods (get(), keys(), values(), items()), and Counting Patterns" },
          { id: "CS_T2_3_L2", type: "lesson", title: "2.3.2 Nested Data Structures and Python Sets" },
          { id: "CS_T2_3_Q1", type: "quiz", title: "⚡ Quiz 2.3: Dictionaries, Sets & Nested Structures" },

          { id: "CS_T2_TEST", type: "test", title: "🏆 Track 2 Mastery Test: Core Data Structures & String Processing" },
        ],
      },
      {
        id: "computer-science-track-3",
        title: "Track 3: Object-Oriented Programming (OOP) & Debugging",
        items: [
          // 3.1 Classes, Objects & Methods
          { id: "CS_T3_1_L1", type: "lesson", title: "3.1.1 Classes, Instances, Attributes, and the __init__ Constructor" },
          { id: "CS_T3_1_L2", type: "lesson", title: "3.1.2 Instance Methods, __str__, and Operator Overloading" },
          { id: "CS_T3_1_Q1", type: "quiz", title: "⚡ Quiz 3.1: Classes, Objects & Methods" },

          // 3.2 Inheritance & Clean Debugging
          { id: "CS_T3_2_L1", type: "lesson", title: "3.2.1 Parent/Child Classes, Inheritance, and Polymorphism" },
          { id: "CS_T3_2_L2", type: "lesson", title: "3.2.2 Raising Exceptions, Assertions, and Using the logging Module" },
          { id: "CS_T3_2_Q1", type: "quiz", title: "⚡ Quiz 3.2: Inheritance & Debugging" },

          { id: "CS_T3_TEST", type: "test", title: "🏆 Track 3 Mastery Test: Object-Oriented Programming & Debugging" },
        ],
      },
      {
        id: "computer-science-track-4",
        title: "Track 4: Files, Data Formats & Databases",
        items: [
          // 4.1 File Handling & Directory Automation
          { id: "CS_T4_1_L1", type: "lesson", title: "4.1.1 File Paths (os.path / pathlib), Reading, and Writing Text Files" },
          { id: "CS_T4_1_L2", type: "lesson", title: "4.1.2 Organizing Files (shutil), Walking Directories, and ZIP Archives (zipfile)" },
          { id: "CS_T4_1_Q1", type: "quiz", title: "⚡ Quiz 4.1: File I/O & Directory Management" },

          // 4.2 Working with Structured Data (CSV, JSON, Excel & PDF)
          { id: "CS_T4_2_L1", type: "lesson", title: "4.2.1 Reading and Writing CSV Files (csv module) and JSON Data (json module)" },
          { id: "CS_T4_2_L2", type: "lesson", title: "4.2.2 Automating Excel Spreadsheets (openpyxl) and Extracting Text from PDFs (pypdf)" },
          { id: "CS_T4_2_Q1", type: "quiz", title: "⚡ Quiz 4.2: CSV, JSON, Excel & PDF Processing" },

          // 4.3 Relational Databases with SQLite
          { id: "CS_T4_3_L1", type: "lesson", title: "4.3.1 Database Concepts, Creating Tables, and Basic SQL (SELECT, INSERT, UPDATE, DELETE)" },
          { id: "CS_T4_3_L2", type: "lesson", title: "4.3.2 Primary/Foreign Keys, Multiple Tables, and JOIN Queries in Python (sqlite3)" },
          { id: "CS_T4_3_Q1", type: "quiz", title: "⚡ Quiz 4.3: SQL & Python Databases" },

          { id: "CS_T4_TEST", type: "test", title: "🏆 Track 4 Mastery Test: Files, Data Formats & Databases" },
        ],
      },
      {
        id: "computer-science-track-5",
        title: "Track 5: Web Scraping, APIs & Task Scheduling",
        items: [
          // 5.1 Web Scraping & HTTP Requests
          { id: "CS_T5_1_L1", type: "lesson", title: "5.1.1 How HTTP Works and Downloading Web Pages with requests" },
          { id: "CS_T5_1_L2", type: "lesson", title: "5.1.2 Parsing HTML and Extracting Web Data with BeautifulSoup" },
          { id: "CS_T5_1_Q1", type: "quiz", title: "⚡ Quiz 5.1: HTTP & Web Scraping" },

          // 5.2 Consuming Web APIs & Task Automation
          { id: "CS_T5_2_L1", type: "lesson", title: "5.2.1 Fetching and Parsing Live API Data (JSON over HTTP)" },
          { id: "CS_T5_2_L2", type: "lesson", title: "5.2.2 Working with time, datetime, and Launching/Scheduling Scripts" },
          { id: "CS_T5_2_Q1", type: "quiz", title: "⚡ Quiz 5.2: Web APIs & Task Scheduling" },

          { id: "CS_T5_TEST", type: "test", title: "🏆 Track 5 Mastery Test: Web Scraping, APIs & Automation" },
        ],
      },
      {
        id: "computer-science-module-2-track-1",
        title: "Module 2, Track 1: Web Architecture & UI/UX Design Foundations",
        items: [
          // 1.1 How the Web Works & Web Architecture
          { id: "CS_M2_T1_1_L1", type: "lesson", title: "1.1.1 The Internet, World Wide Web, HTTP, Domains, and Hosting" },
          { id: "CS_M2_T1_1_L2", type: "lesson", title: "1.1.2 Client-Server Web Architecture and Web Browsers" },
          { id: "CS_M2_T1_1_Q1", type: "quiz", title: "⚡ Quiz 1.1: Web Architecture & How Websites Work" },

          // 1.2 UI/UX Principles & Design Planning
          { id: "CS_M2_T1_2_L1", type: "lesson", title: "1.2.1 Understanding UI vs. UX Design and Core Design Standards" },
          { id: "CS_M2_T1_2_L2", type: "lesson", title: "1.2.2 Planning Websites: Sitemaps, Wireframes, User Flows, and Prototypes" },
          { id: "CS_M2_T1_2_Q1", type: "quiz", title: "⚡ Quiz 1.2: UI/UX Principles, Sitemaps & Wireframing" },

          { id: "CS_M2_T1_TEST", type: "test", title: "🏆 Module 2, Track 1 Mastery Test: Web Architecture & UI/UX Foundations" },
        ],
      },
      {
        id: "computer-science-module-2-track-2",
        title: "Module 2, Track 2: Core HTML5 Structure & Content",
        items: [
          // 2.1 HTML Document Anatomy & Text
          { id: "CS_M2_T2_1_L1", type: "lesson", title: "2.1.1 <!DOCTYPE>, <html>, <head>, <meta>, <body>, and Comments" },
          { id: "CS_M2_T2_1_L2", type: "lesson", title: "2.1.2 Headings, Paragraphs, Text Formatting, and Semantic Phrase Tags (<strong>, <em>, <code>, <blockquote>)" },
          { id: "CS_M2_T2_1_Q1", type: "quiz", title: "⚡ Quiz 2.1: HTML Document Structure & Text Elements" },

          // 2.2 Lists, Links & Navigation
          { id: "CS_M2_T2_2_L1", type: "lesson", title: "2.2.1 Ordered (<ol>), Unordered (<ul>), and Definition (<dl>) Lists" },
          { id: "CS_M2_T2_2_L2", type: "lesson", title: "2.2.2 Hyperlinks (<a>), Relative vs. Absolute Paths, Section Anchors, and target Attributes" },
          { id: "CS_M2_T2_2_Q1", type: "quiz", title: "⚡ Quiz 2.2: Lists, Links & Navigation Paths" },

          // 2.3 Images, Audio, Video & Iframes
          { id: "CS_M2_T2_3_L1", type: "lesson", title: "2.3.1 Embedding Images (<img>), Alt Text, <figure>, and Image Formats" },
          { id: "CS_M2_T2_3_L2", type: "lesson", title: "2.3.2 Native HTML5 <audio>, <video>, and Embedding Content with <iframe>" },
          { id: "CS_M2_T2_3_Q1", type: "quiz", title: "⚡ Quiz 2.3: Images, Multimedia & Iframes" },

          // 2.4 Tables, Forms & Semantic HTML5 Layout
          { id: "CS_M2_T2_4_L1", type: "lesson", title: "2.4.1 Structuring Data with Tables (<table>, <thead>, <tbody>, colspan, rowspan)" },
          { id: "CS_M2_T2_4_L2", type: "lesson", title: "2.4.2 Interactive Forms (<form>, <input> types, <select>, <textarea>, <label>, Validation Attributes)" },
          { id: "CS_M2_T2_4_L3", type: "lesson", title: "2.4.3 Block vs. Inline Elements (<div>, <span>) and Semantic HTML5 Tags (<header>, <nav>, <main>, <section>, <article>, <footer>)" },
          { id: "CS_M2_T2_4_Q1", type: "quiz", title: "⚡ Quiz 2.4: Tables, Forms & Semantic HTML5" },

          { id: "CS_M2_T2_TEST", type: "test", title: "🏆 Module 2, Track 2 Mastery Test: Core HTML5 Structure & Content" },
        ],
      },
      {
        id: "computer-science-module-2-track-3",
        title: "Module 2, Track 3: CSS3 Styling & The Box Model",
        items: [
          // 3.1 CSS Selectors, Cascade & Colors
          { id: "CS_M2_T3_1_L1", type: "lesson", title: "3.1.1 Inline, Internal, and External CSS, Syntax, and Selectors (Element, Class, ID, Attribute, Pseudo-classes)" },
          { id: "CS_M2_T3_1_L2", type: "lesson", title: "3.1.2 Specificity, Inheritance, and Color Systems (Hex, RGB, RGBA, HSL)" },
          { id: "CS_M2_T3_1_Q1", type: "quiz", title: "⚡ Quiz 3.1: CSS Selectors, Specificity & Colors" },

          // 3.2 Typography, Backgrounds & Styling Lists/Tables/Forms
          { id: "CS_M2_T3_2_L1", type: "lesson", title: "3.2.1 Web Typography (font-family, font-size, line-height, text-align, Google Fonts)" },
          { id: "CS_M2_T3_2_L2", type: "lesson", title: "3.2.2 Backgrounds (background-color, background-image, gradients) and Styling Lists, Tables & Forms" },
          { id: "CS_M2_T3_2_Q1", type: "quiz", title: "⚡ Quiz 3.2: Typography, Backgrounds & Component Styling" },

          // 3.3 The CSS Box Model
          { id: "CS_M2_T3_3_L1", type: "lesson", title: "3.3.1 Content, padding, border, margin, and box-sizing: border-box" },
          { id: "CS_M2_T3_3_L2", type: "lesson", title: "3.3.2 Display Properties (block, inline, inline-block, none) and Overflow" },
          { id: "CS_M2_T3_3_Q1", type: "quiz", title: "⚡ Quiz 3.3: The CSS Box Model & Display" },

          { id: "CS_M2_T3_TEST", type: "test", title: "🏆 Module 2, Track 3 Mastery Test: CSS3 Styling & The Box Model" },
        ],
      },
      {
        id: "computer-science-module-2-track-4",
        title: "Module 2, Track 4: Modern CSS Layout, Responsive Design & Frameworks",
        items: [
          // 4.1 Positioning & Modern CSS Layouts (Flexbox & Grid)
          { id: "CS_M2_T4_1_L1", type: "lesson", title: "4.1.1 CSS Positioning (static, relative, absolute, fixed, sticky) and z-index" },
          { id: "CS_M2_T4_1_L2", type: "lesson", title: "4.1.2 Building One-Dimensional Layouts with CSS Flexbox" },
          { id: "CS_M2_T4_1_L3", type: "lesson", title: "4.1.3 Building Two-Dimensional Layouts with CSS Grid" },
          { id: "CS_M2_T4_1_Q1", type: "quiz", title: "⚡ Quiz 4.1: Positioning, Flexbox & CSS Grid" },

          // 4.2 Responsive Web Design & Bootstrap 5
          { id: "CS_M2_T4_2_L1", type: "lesson", title: "4.2.1 Viewport Meta Tag, Fluid Units (%, rem, vh, vw), and CSS Media Queries" },
          { id: "CS_M2_T4_2_L2", type: "lesson", title: "4.2.2 CSS Frameworks Overview and Bootstrap 5 Grid, Utilities & Components" },
          { id: "CS_M2_T4_2_Q1", type: "quiz", title: "⚡ Quiz 4.2: Responsive Design, Media Queries & Bootstrap" },

          // 4.3 Testing, Deployment & Hosting
          { id: "CS_M2_T4_3_L1", type: "lesson", title: "4.3.1 Browser DevTools Inspection, Cross-Device Testing, and Accessibility Basics" },
          { id: "CS_M2_T4_3_L2", type: "lesson", title: "4.3.2 Deploying and Hosting a Live Static Website" },
          { id: "CS_M2_T4_3_Q1", type: "quiz", title: "⚡ Quiz 4.3: Debugging, Testing & Deployment" },

          { id: "CS_M2_T4_TEST", type: "test", title: "🏆 Module 2, Track 4 Mastery Test: Modern CSS Layout, Responsive Design & Deployment" },
        ],
      },
      {
        id: "computer-science-module-3-track-1",
        title: "Module 3, Track 1: JavaScript Foundations & Functions",
        items: [
          // 1.1 Values, Types, Bindings & Control Flow
          { id: "CS_M3_T1_1_L1", type: "lesson", title: "1.1.1 Numbers, Strings, Booleans, Empty Values (null, undefined), and Type Conversion" },
          { id: "CS_M3_T1_1_L2", type: "lesson", title: "1.1.2 Variables (let, const), Expressions, Statements, and console.log()" },
          { id: "CS_M3_T1_1_L3", type: "lesson", title: "1.1.3 Conditionals (if/else, switch) and Loops (while, do, for, break/continue)" },
          { id: "CS_M3_T1_1_Q1", type: "quiz", title: "⚡ Quiz 1.1: JavaScript Data Types, Variables & Control Flow" },

          // 1.2 Functions, Scope & Closures
          { id: "CS_M3_T1_2_L1", type: "lesson", title: "1.2.1 Function Declarations, Function Expressions, and Arrow Functions (=>)" },
          { id: "CS_M3_T1_2_L2", type: "lesson", title: "1.2.2 Local vs. Global Scope, Optional Arguments, Closures, and Recursion" },
          { id: "CS_M3_T1_2_Q1", type: "quiz", title: "⚡ Quiz 1.2: Arrow Functions, Scope & Closures" },

          { id: "CS_M3_T1_TEST", type: "test", title: "🏆 Module 3, Track 1 Mastery Test: JavaScript Foundations & Functions" },
        ],
      },
      {
        id: "computer-science-module-3-track-2",
        title: "Module 3, Track 2: Data Structures, Higher-Order Functions & Objects",
        items: [
          // 2.1 Arrays, Objects & Modern ES6+ Syntax
          { id: "CS_M3_T2_1_L1", type: "lesson", title: "2.1.1 Arrays, Array Methods (push, pop, slice, indexOf), and String Properties" },
          { id: "CS_M3_T2_1_L2", type: "lesson", title: "2.1.2 Objects, Properties, Mutability, Destructuring, and Rest/Spread Operators (...)" },
          { id: "CS_M3_T2_1_L3", type: "lesson", title: "2.1.3 Working with JSON (JSON.stringify() and JSON.parse())" },
          { id: "CS_M3_T2_1_Q1", type: "quiz", title: "⚡ Quiz 2.1: Arrays, Objects, Destructuring & JSON" },

          // 2.2 Higher-Order Functions
          { id: "CS_M3_T2_2_L1", type: "lesson", title: "2.2.1 Functions as Values and Abstracting Repetition" },
          { id: "CS_M3_T2_2_L2", type: "lesson", title: "2.2.2 Essential Array Methods: .filter(), .map(), and .reduce()" },
          { id: "CS_M3_T2_2_Q1", type: "quiz", title: "⚡ Quiz 2.2: Higher-Order Array Methods" },

          // 2.3 Objects, Classes, Error Handling & Modules
          { id: "CS_M3_T2_3_L1", type: "lesson", title: "2.3.1 JavaScript Classes, Constructors, Methods, and Inheritance" },
          { id: "CS_M3_T2_3_L2", type: "lesson", title: "2.3.2 Strict Mode, Debugging, and Error Handling (try, catch, throw)" },
          { id: "CS_M3_T2_3_L3", type: "lesson", title: "2.3.3 ES Modules (import/export) and Managing Packages with NPM" },
          { id: "CS_M3_T2_3_Q1", type: "quiz", title: "⚡ Quiz 2.3: Classes, Error Handling & ES Modules" },

          { id: "CS_M3_T2_TEST", type: "test", title: "🏆 Module 3, Track 2 Mastery Test: Data Structures, Higher-Order Functions & Objects" },
        ],
      },
      {
        id: "computer-science-module-3-track-3",
        title: "Module 3, Track 3: Browser DOM, Events & Asynchronous JavaScript",
        items: [
          // 3.1 The Document Object Model (DOM) & Events
          { id: "CS_M3_T3_1_L1", type: "lesson", title: "3.1.1 Selecting Elements (querySelector), Changing Content, and Modifying Styles/Classes" },
          { id: "CS_M3_T3_1_L2", type: "lesson", title: "3.1.2 Creating/Removing DOM Nodes and Traversing the DOM Tree" },
          { id: "CS_M3_T3_1_L3", type: "lesson", title: "3.1.3 Event Listeners (addEventListener), Event Objects, Propagation, and Form Validation" },
          { id: "CS_M3_T3_1_Q1", type: "quiz", title: "⚡ Quiz 3.1: DOM Manipulation & Event Handling" },

          // 3.2 Asynchronous JavaScript & Web APIs
          { id: "CS_M3_T3_2_L1", type: "lesson", title: "3.2.1 Asynchronicity, Promises, and async/await" },
          { id: "CS_M3_T3_2_L2", type: "lesson", title: "3.2.2 Making HTTP Requests with the fetch() API and Client-Side Storage (localStorage)" },
          { id: "CS_M3_T3_2_Q1", type: "quiz", title: "⚡ Quiz 3.2: Promises, Async/Await & Fetch API" },

          { id: "CS_M3_T3_TEST", type: "test", title: "🏆 Module 3, Track 3 Mastery Test: Browser DOM, Events & Async JS" },
        ],
      },
      {
        id: "computer-science-module-3-track-4",
        title: "Module 3, Track 4: React Fundamentals & Component Architecture",
        items: [
          // 4.1 Setting Up React & JSX
          { id: "CS_M3_T4_1_L1", type: "lesson", title: "4.1.1 Modern React Project Setup (Vite / Create React App) and Folder Structure" },
          { id: "CS_M3_T4_1_L2", type: "lesson", title: "4.1.2 Writing JSX, Embedding JavaScript Expressions, and Rendering Elements" },
          { id: "CS_M3_T4_1_Q1", type: "quiz", title: "⚡ Quiz 4.1: React Setup & JSX Syntax" },

          // 4.2 Components, Props & Styling
          { id: "CS_M3_T4_2_L1", type: "lesson", title: "4.2.1 Building Reusable Functional Components and Wrapper Components (children)" },
          { id: "CS_M3_T4_2_L2", type: "lesson", title: "4.2.2 Passing Data with Props, Prop Destructuring, and Conditional Rendering" },
          { id: "CS_M3_T4_2_L3", type: "lesson", title: "4.2.3 Styling React Components (CSS Modules, Inline Styles, and Component Libraries)" },
          { id: "CS_M3_T4_2_Q1", type: "quiz", title: "⚡ Quiz 4.2: Components, Props & Styling" },

          { id: "CS_M3_T4_TEST", type: "test", title: "🏆 Module 3, Track 4 Mastery Test: React Fundamentals & Component Architecture" },
        ],
      },
      {
        id: "computer-science-module-3-track-5",
        title: "Module 3, Track 5: React State, Hooks & Application Architecture",
        items: [
          // 5.1 State Management & Events with Hooks
          { id: "CS_M3_T5_1_L1", type: "lesson", title: "5.1.1 Managing Component State with useState and Debugging with React DevTools" },
          { id: "CS_M3_T5_1_L2", type: "lesson", title: "5.1.2 Handling Events and Building Controlled Forms in React" },
          { id: "CS_M3_T5_1_Q1", type: "quiz", title: "⚡ Quiz 5.1: useState, Events & Controlled Forms" },

          // 5.2 Side Effects, API Calls & Global State
          { id: "CS_M3_T5_2_L1", type: "lesson", title: "5.2.1 Synchronizing with Side Effects and Fetching API Data using useEffect" },
          { id: "CS_M3_T5_2_L2", type: "lesson", title: "5.2.2 Sharing Global State with Context API (useContext) and Intro to Redux" },
          { id: "CS_M3_T5_2_Q1", type: "quiz", title: "⚡ Quiz 5.2: useEffect, API Integration & Context" },

          // 5.3 Routing, Authentication & Performance Optimization
          { id: "CS_M3_T5_3_L1", type: "lesson", title: "5.3.1 Multi-Page Navigation with React Router and Protected Login Routes" },
          { id: "CS_M3_T5_3_L2", type: "lesson", title: "5.3.2 Optimizing Performance with React.memo, useMemo, useCallback, and Lazy Loading" },
          { id: "CS_M3_T5_3_Q1", type: "quiz", title: "⚡ Quiz 5.3: Routing, Auth & React Performance" },

          { id: "CS_M3_T5_TEST", type: "test", title: "🏆 Module 3, Track 5 Mastery Test: React State, Hooks & Application Architecture" },
        ],
      },
    ],
  },
  Economics: {
    lessons: [
      // ==================== TRACK 1: FOUNDATIONS OF ECONOMICS & ECONOMIC SYSTEMS ====================
      // 1.1 Introducing Economics
      { id: "EC_T1_1_L1", type: "lesson", title: "1.1.1 Meaning and Branches of Economics" },
      { id: "EC_T1_1_L2", type: "lesson", title: "1.1.2 Methods and Approaches of Studying Economics" },
      { id: "EC_T1_1_L3", type: "lesson", title: "1.1.3 Decision-Making Units" },
      { id: "EC_T1_1_Q1", type: "quiz", title: "⚡ Quiz 1.1: Introducing Economics" },

      // 1.2 Basic Economic Problems & Economic Systems
      { id: "EC_T1_2_L1", type: "lesson", title: "1.2.1 Scarcity, Choice, and Opportunity Cost" },
      { id: "EC_T1_2_L2", type: "lesson", title: "1.2.2 Central Problems of Economics" },
      { id: "EC_T1_2_L3", type: "lesson", title: "1.2.3 Economic Systems" },
      { id: "EC_T1_2_Q1", type: "quiz", title: "⚡ Quiz 1.2: Economic Problems & Systems" },

      // 1.3 Economic Resources & Markets
      { id: "EC_T1_3_L1", type: "lesson", title: "1.3.1 Types of Resources, Factor Payments, and Renewable vs. Non-Renewable Resources" },
      { id: "EC_T1_3_L2", type: "lesson", title: "1.3.2 Types of Markets and Circular Flow of Economic Activities" },
      { id: "EC_T1_3_L3", type: "lesson", title: "1.3.3 Land as an Economic Resource in Ethiopia" },
      { id: "EC_T1_3_Q1", type: "quiz", title: "⚡ Quiz 1.3: Economic Resources & Markets" },

      { id: "EC_T1_TEST", type: "test", title: "🏆 Track 1 Mastery Test: Foundations of Economics & Economic Systems" },

      // ==================== TRACK 2: CONSUMER BEHAVIOR, DEMAND & SUPPLY ====================
      // 2.1 Demand, Supply & Elasticity
      { id: "EC_T2_1_L1", type: "lesson", title: "2.1.1 Theory of Demand and Supply" },
      { id: "EC_T2_1_L2", type: "lesson", title: "2.1.2 Market Equilibrium" },
      { id: "EC_T2_1_L3", type: "lesson", title: "2.1.3 Elasticities of Demand and Supply" },
      { id: "EC_T2_1_Q1", type: "quiz", title: "⚡ Quiz 2.1: Demand, Supply & Elasticities" },

      // 2.2 Theory of Consumer Behavior
      { id: "EC_T2_2_L1", type: "lesson", title: "2.2.1 Cardinal Utility Theory and Consumer Maximization" },
      { id: "EC_T2_2_L2", type: "lesson", title: "2.2.2 Ordinal Utility Theory, Indifference Curves, and Marginal Rate of Substitution (MRS)" },
      { id: "EC_T2_2_L3", type: "lesson", title: "2.2.3 The Budget Line and Factors Affecting It" },
      { id: "EC_T2_2_L4", type: "lesson", title: "2.2.4 Consumer Optimum and Deriving the Demand Curve" },
      { id: "EC_T2_2_Q1", type: "quiz", title: "⚡ Quiz 2.2: Cardinal & Ordinal Utility, Budget Lines & Consumer Optimum" },

      { id: "EC_T2_TEST", type: "test", title: "🏆 Track 2 Mastery Test: Consumer Behavior, Demand & Supply" },

      // ==================== TRACK 3: PRODUCTION, COST & MARKET STRUCTURES ====================
      // 3.1 Theories of Production & Cost
      { id: "EC_T3_1_L1", type: "lesson", title: "3.1.1 Definition of Production, Inputs, Outputs, and Periods of Production" },
      { id: "EC_T3_1_L2", type: "lesson", title: "3.1.2 Theory of Production (Short Run and Long Run)" },
      { id: "EC_T3_1_L3", type: "lesson", title: "3.1.3 Theory and Costs of Production" },
      { id: "EC_T3_1_Q1", type: "quiz", title: "⚡ Quiz 3.1: Production & Cost Theories" },

      // 3.2 Market Structure & Firm Decisions
      { id: "EC_T3_2_L1", type: "lesson", title: "3.2.1 Perfect Competition Market (Demand, Revenue, Cost, and Equilibrium)" },
      { id: "EC_T3_2_L2", type: "lesson", title: "3.2.2 Pure Monopoly Market and Price Discrimination" },
      { id: "EC_T3_2_L3", type: "lesson", title: "3.2.3 Monopolistic Competition Market" },
      { id: "EC_T3_2_L4", type: "lesson", title: "3.2.4 Oligopoly Market (Collusive and Non-Collusive)" },
      { id: "EC_T3_2_Q1", type: "quiz", title: "⚡ Quiz 3.2: Market Structures & Firm Decisions" },

      // 3.3 Market Failure & Consumer Protection
      { id: "EC_T3_3_L1", type: "lesson", title: "3.3.1 Common Types and Solutions to Market Failures" },
      { id: "EC_T3_3_L2", type: "lesson", title: "3.3.2 Public Goods and Externalities" },
      { id: "EC_T3_3_L3", type: "lesson", title: "3.3.3 Asymmetric Information and Consumer Protection" },
      { id: "EC_T3_3_Q1", type: "quiz", title: "⚡ Quiz 3.3: Market Failure, Public Goods & Externalities" },

      { id: "EC_T3_TEST", type: "test", title: "🏆 Track 3 Mastery Test: Production, Cost & Market Structures" },

      // ==================== TRACK 4: MONEY, BANKING, TRADE & FINANCE ====================
      // 4.1 Money, Banking & Ethiopian Financial Institutions
      { id: "EC_T4_1_L1", type: "lesson", title: "4.1.1 Definition, Evolution, Functions, and Demand/Supply of Money" },
      { id: "EC_T4_1_L2", type: "lesson", title: "4.1.2 Electronic Money (E-money) and Electronic Banking (E-banking)" },
      { id: "EC_T4_1_L3", type: "lesson", title: "4.1.3 Financial Intermediaries, Markets, and Institutions" },
      { id: "EC_T4_1_L4", type: "lesson", title: "4.1.4 Historical Development of Banks, Micro-Finance, and Indigenous Financial Institutions in Ethiopia" },
      { id: "EC_T4_1_Q1", type: "quiz", title: "⚡ Quiz 4.1: Money, Banking & Ethiopian Financial Institutions" },

      // 4.2 Trade & Finance
      { id: "EC_T4_2_L1", type: "lesson", title: "4.2.1 Domestic Trade, Basis of International Trade, and Trade Theories" },
      { id: "EC_T4_2_L2", type: "lesson", title: "4.2.2 Balance of Payment Components (Current and Capital Accounts)" },
      { id: "EC_T4_2_L3", type: "lesson", title: "4.2.3 Trade Policies, Strategies, and Exchange Rate Determination" },
      { id: "EC_T4_2_L4", type: "lesson", title: "4.2.4 Regional Integration and Globalization Practices in Ethiopia" },
      { id: "EC_T4_2_Q1", type: "quiz", title: "⚡ Quiz 4.2: International Trade, Balance of Payments & Exchange Rates" },

      { id: "EC_T4_TEST", type: "test", title: "🏆 Track 4 Mastery Test: Money, Banking, Trade & Finance" },

      // ==================== TRACK 5: MACROECONOMICS & POLICY INSTRUMENTS ====================
      // 5.1 National Income Accounting
      { id: "EC_T5_1_L1", type: "lesson", title: "5.1.1 Gross Domestic Product (GDP) and Gross National Product (GNP)" },
      { id: "EC_T5_1_L2", type: "lesson", title: "5.1.2 Approaches to Measuring National Income and Circular Flow" },
      { id: "EC_T5_1_L3", type: "lesson", title: "5.1.3 GDP Measurement Problems, Nominal vs. Real GDP, CPI, and Income Distribution" },
      { id: "EC_T5_1_Q1", type: "quiz", title: "⚡ Quiz 5.1: GDP, GNP & National Income Measurement" },

      // 5.2 Consumption, Saving & Investment
      { id: "EC_T5_2_L1", type: "lesson", title: "5.2.1 Consumption (APC, MPC, and Determinants)" },
      { id: "EC_T5_2_L2", type: "lesson", title: "5.2.2 Saving (APS, MPS, Determinants, and Relationships with Consumption)" },
      { id: "EC_T5_2_L3", type: "lesson", title: "5.2.3 Investment Types, Determinants, and Role in Economic Growth" },
      { id: "EC_T5_2_Q1", type: "quiz", title: "⚡ Quiz 5.2: Consumption, Saving & Investment" },

      // 5.3 Fundamental Macroeconomic Concepts & Thought
      { id: "EC_T5_3_L1", type: "lesson", title: "5.3.1 Macroeconomic Variables, Goals, and Focus Areas" },
      { id: "EC_T5_3_L2", type: "lesson", title: "5.3.2 Key Challenges (Economic Growth, Inflation, Unemployment, Business Cycles, Balance of Trade)" },
      { id: "EC_T5_3_L3", type: "lesson", title: "5.3.3 Schools of Macroeconomic Thought (Classical, Keynesian, Monetarist, New Classical, New Keynesian)" },
      { id: "EC_T5_3_Q1", type: "quiz", title: "⚡ Quiz 5.3: Macroeconomic Challenges & Schools of Thought" },

      // 5.4 Aggregate Demand & Aggregate Supply
      { id: "EC_T5_4_L1", type: "lesson", title: "5.4.1 Aggregate Demand Curve and Its Shifts" },
      { id: "EC_T5_4_L2", type: "lesson", title: "5.4.2 Short-Run (SRAS) and Long-Run (LRAS) Aggregate Supply Curves" },
      { id: "EC_T5_4_L3", type: "lesson", title: "5.4.3 Equilibrium and Shocks to Aggregate Demand and Supply" },
      { id: "EC_T5_4_Q1", type: "quiz", title: "⚡ Quiz 5.4: AD-AS Analysis & Economic Shocks" },

      // 5.5 Macroeconomic Policy Instruments & Taxation
      { id: "EC_T5_5_L1", type: "lesson", title: "5.5.1 Fiscal Policy (Tools and Types)" },
      { id: "EC_T5_5_L2", type: "lesson", title: "5.5.2 Monetary Policy (Tools and Types)" },
      { id: "EC_T5_5_L3", type: "lesson", title: "5.5.3 Income, Wage, and Foreign Exchange Policies" },
      { id: "EC_T5_5_L4", type: "lesson", title: "5.5.4 Tax Theory, Principles, Equity Approaches, and Taxation in Ethiopia" },
      { id: "EC_T5_5_Q1", type: "quiz", title: "⚡ Quiz 5.5: Fiscal, Monetary & Tax Policies" },

      { id: "EC_T5_TEST", type: "test", title: "🏆 Track 5 Mastery Test: Macroeconomics & Policy Instruments" },

      // ==================== TRACK 6: ECONOMIC DEVELOPMENT, ENTREPRENEURSHIP & ETHIOPIAN ECONOMY ====================
      // 6.1 Economic Growth, Development & Poverty
      { id: "EC_T6_1_L1", type: "lesson", title: "6.1.1 Economic Growth, Sources, Productivity, and Business Cycles" },
      { id: "EC_T6_1_L2", type: "lesson", title: "6.1.2 Human Development Index (HDI), Capability Approach, and Sustainable Development (MDGs & SDGs)" },
      { id: "EC_T6_1_L3", type: "lesson", title: "6.1.3 Concept and Measurement of Poverty and Inequality" },
      { id: "EC_T6_1_L4", type: "lesson", title: "6.1.4 Poverty, Inequality, and Indigenous Knowledge in Ethiopia" },
      { id: "EC_T6_1_Q1", type: "quiz", title: "⚡ Quiz 6.1: Economic Development, HDI & Poverty" },

      // 6.2 Ethiopian Economy, Sectors & Reforms
      { id: "EC_T6_2_L1", type: "lesson", title: "6.2.1 Structure of the Ethiopian Economy (Agriculture, Industry, and Service Sectors)" },
      { id: "EC_T6_2_L2", type: "lesson", title: "6.2.2 Historical National Development Plans (Imperial, Socialist, and FDRE)" },
      { id: "EC_T6_2_L3", type: "lesson", title: "6.2.3 Post-2021 Development Plans, Home-Grown Economic Reforms, and Fiscal Decentralization" },
      { id: "EC_T6_2_Q1", type: "quiz", title: "⚡ Quiz 6.2: Ethiopian Economic Sectors & Reforms" },

      // 6.3 Economy, Environment & Climate Change
      { id: "EC_T6_3_L1", type: "lesson", title: "6.3.1 Rural/Urban Development, Population, Resources, and the Environment" },
      { id: "EC_T6_3_L2", type: "lesson", title: "6.3.2 Global Warming and Climate Change (Causes, Indicators, Impacts, and Vulnerability)" },
      { id: "EC_T6_3_L3", type: "lesson", title: "6.3.3 Green Economy, Green Growth, and Green Economy Development in Ethiopia" },
      { id: "EC_T6_3_Q1", type: "quiz", title: "⚡ Quiz 6.3: Environment, Climate Change & Green Economy" },

      // 6.4 Entrepreneurship & Business Startups
      { id: "EC_T6_4_L1", type: "lesson", title: "6.4.1 Enterprise, Entrepreneurial Mindset, and Local Problem-Solving" },
      { id: "EC_T6_4_L2", type: "lesson", title: "6.4.2 Innovation, Business Startups, and Types of Business Organizations" },
      { id: "EC_T6_4_L3", type: "lesson", title: "6.4.3 Business Feasibility Analysis and Promotion" },
      { id: "EC_T6_4_Q1", type: "quiz", title: "⚡ Quiz 6.4: Entrepreneurship & Business Startups" },

      { id: "EC_T6_TEST", type: "test", title: "🏆 Track 6 Mastery Test: Economic Development, Entrepreneurship & Ethiopian Economy" },
    ]
  },
  Geography: {
    lessons: [
      // ==================== TRACK 1: EARTH FORMATION, PLATE TECTONICS & LANDFORMS ====================
      // 1.1 Formation of Continents & Plate Tectonics
      { id: "GEO_T1_1_L1", type: "lesson", title: "1.1.1 Formation of Continents/Oceans and the Geological Timescale" },
      { id: "GEO_T1_1_L2", type: "lesson", title: "1.1.2 Continental Drift Theory and Changing Positions of Continents" },
      { id: "GEO_T1_1_L3", type: "lesson", title: "1.1.3 Plate Tectonics Theory, Plate Movements, and Plate Boundaries" },
      { id: "GEO_T1_1_L4", type: "lesson", title: "1.1.4 Major Geological Processes Associated with Plate Tectonics" },
      { id: "GEO_T1_1_Q1", type: "quiz", title: "⚡ Quiz 1.1: Continental Drift, Plate Tectonics & Geological Time" },

      // 1.2 Landforms & Topography of Ethiopia and Africa
      { id: "GEO_T1_2_L1", type: "lesson", title: "1.2.1 Meaning, Scope, and Branches of Geography" },
      { id: "GEO_T1_2_L2", type: "lesson", title: "1.2.2 Location, Size, Shape, and Geological History of Ethiopia" },
      { id: "GEO_T1_2_L3", type: "lesson", title: "1.2.3 Major Landforms of Ethiopia and Africa" },
      { id: "GEO_T1_2_Q1", type: "quiz", title: "⚡ Quiz 1.2: Landforms & Topography of Ethiopia and Africa" },

      { id: "GEO_T1_TEST", type: "test", title: "🏆 Track 1 Mastery Test: Earth Formation, Plate Tectonics & Landforms" },

      // ==================== TRACK 2: WORLD, AFRICAN & ETHIOPIAN CLIMATE SYSTEMS ====================
      // 2.1 World Climate Classification & Regions
      { id: "GEO_T2_1_L1", type: "lesson", title: "2.1.1 Criteria for Climate Classification and Köppen’s Climate Classification" },
      { id: "GEO_T2_1_L2", type: "lesson", title: "2.1.2 World Climatic Regions and Factors Influencing Them" },
      { id: "GEO_T2_1_L3", type: "lesson", title: "2.1.3 Local/Indigenous Climate Classification of Ethiopia" },
      { id: "GEO_T2_1_Q1", type: "quiz", title: "⚡ Quiz 2.1: Climate Classification & World Climatic Regions" },

      // 2.2 Climate of Ethiopia and Africa
      { id: "GEO_T2_2_L1", type: "lesson", title: "2.2.1 Climate Types, Zones, and Influencing Factors in Ethiopia" },
      { id: "GEO_T2_2_L2", type: "lesson", title: "2.2.2 Climate Types, Zones, and Benefits in Africa" },
      { id: "GEO_T2_2_L3", type: "lesson", title: "2.2.3 Relationship Between Climate, Soil, Vegetation, and Conservation" },
      { id: "GEO_T2_2_Q1", type: "quiz", title: "⚡ Quiz 2.2: Climate & Vegetation of Ethiopia and Africa" },

      // 2.3 Climate Change & Green Economy
      { id: "GEO_T2_3_L1", type: "lesson", title: "2.3.1 Basic Concepts, Trends, and Natural vs. Human-Induced Climate Change" },
      { id: "GEO_T2_3_L2", type: "lesson", title: "2.3.2 Consequences of Climate Change and Challenges to Africa’s Development" },
      { id: "GEO_T2_3_L3", type: "lesson", title: "2.3.3 Adaptation/Mitigation Strategies and International Climate Agreements" },
      { id: "GEO_T2_3_L4", type: "lesson", title: "2.3.4 Pillars of Ethiopia’s Climate Resilient Green Economy (CRGE)" },
      { id: "GEO_T2_3_Q1", type: "quiz", title: "⚡ Quiz 2.3: Climate Change, Adaptation & Ethiopia’s Green Economy" },

      { id: "GEO_T2_TEST", type: "test", title: "🏆 Track 2 Mastery Test: World, African & Ethiopian Climate Systems" },

      // ==================== TRACK 3: NATURAL RESOURCES & RESOURCE CONFLICT MANAGEMENT ====================
      // 3.1 Natural Resource Base of Ethiopia and Africa
      { id: "GEO_T3_1_L1", type: "lesson", title: "3.1.1 Major Drainage Basins, Water Resources, and Management in Ethiopia and Africa" },
      { id: "GEO_T3_1_L2", type: "lesson", title: "3.1.2 Main Types of Soils, Mineral Resources, and Energy Resources" },
      { id: "GEO_T3_1_L3", type: "lesson", title: "3.1.3 Major Vegetation Zones and Wildlife of Africa" },
      { id: "GEO_T3_1_Q1", type: "quiz", title: "⚡ Quiz 3.1: Water, Soil, Mineral & Wildlife Resources" },

      // 3.2 Resource Management, Transboundary Rivers & Conflict Resolution
      { id: "GEO_T3_2_L1", type: "lesson", title: "3.2.1 Concept of Sustainable Development, Land Functions, and Land Degradation" },
      { id: "GEO_T3_2_L2", type: "lesson", title: "3.2.2 Transboundary Rivers and Water Use in Ethiopia, Sudan, and Egypt" },
      { id: "GEO_T3_2_L3", type: "lesson", title: "3.2.3 Resource Use Policies, Governance of Natural Resources, and Resource Conflicts" },
      { id: "GEO_T3_2_L4", type: "lesson", title: "3.2.4 Indigenous Conflict Resolution Practices" },
      { id: "GEO_T3_2_Q1", type: "quiz", title: "⚡ Quiz 3.2: Transboundary Rivers, Resource Policies & Conflict Resolution" },

      { id: "GEO_T3_TEST", type: "test", title: "🏆 Track 3 Mastery Test: Natural Resources & Resource Conflict Management" },

      // ==================== TRACK 4: POPULATION DYNAMICS, POLICIES & SETTLEMENT ====================
      // 4.1 Population Characteristics of Ethiopia and Africa
      { id: "GEO_T4_1_L1", type: "lesson", title: "4.1.1 Demographic Trends, Population Structure, and Growth in Ethiopia and Africa" },
      { id: "GEO_T4_1_L2", type: "lesson", title: "4.1.2 Population Distribution, Density, and Urban vs. Rural Settlement Patterns" },
      { id: "GEO_T4_1_L3", type: "lesson", title: "4.1.3 Cultural Diversity, Ethnic Composition, and Impact on Socioeconomic Development" },
      { id: "GEO_T4_1_Q1", type: "quiz", title: "⚡ Quiz 4.1: Population & Settlement in Ethiopia and Africa" },

      // 4.2 Global Population Dynamics, Policies & Environment
      { id: "GEO_T4_2_L1", type: "lesson", title: "4.2.1 World Population Growth, Population Theories, and Accelerated Growth Factors" },
      { id: "GEO_T4_2_L2", type: "lesson", title: "4.2.2 International Migrations and Population Policies" },
      { id: "GEO_T4_2_L3", type: "lesson", title: "4.2.3 Relationship Between Population, Socioeconomic Development, and Environmental Health" },
      { id: "GEO_T4_2_Q1", type: "quiz", title: "⚡ Quiz 4.2: Population Theories, Migration & Environmental Health" },

      { id: "GEO_T4_TEST", type: "test", title: "🏆 Track 4 Mastery Test: Population Dynamics, Policies & Settlement" },

      // ==================== TRACK 5: ECONOMIC ACTIVITIES, GLOBALIZATION & DEVELOPMENT ====================
      // 5.1 Economic & Cultural Activities of Ethiopia and Africa
      { id: "GEO_T5_1_L1", type: "lesson", title: "5.1.1 Primary, Secondary, and Tertiary Economic Activities (Agriculture, Industry, Services)" },
      { id: "GEO_T5_1_L2", type: "lesson", title: "5.1.2 Employment Structure, Unemployment Solutions, and Linguistic/Religious Diversity in Africa" },
      { id: "GEO_T5_1_L3", type: "lesson", title: "5.1.3 Africa’s Agenda 2063 and Sustainable Development Goals (SDGs)" },
      { id: "GEO_T5_1_Q1", type: "quiz", title: "⚡ Quiz 5.1: Economic Sectors, Agenda 2063 & SDGs" },

      // 5.2 Geography & Challenges of Economic Development
      { id: "GEO_T5_2_L1", type: "lesson", title: "5.2.1 Effects of Geographic Location, Disadvantages of Landlocked Countries, and Interregional Trade" },
      { id: "GEO_T5_2_L2", type: "lesson", title: "5.2.2 Multiple Faces of Poverty, Climate Extremes, and Growing Regional Imbalances" },
      { id: "GEO_T5_2_L3", type: "lesson", title: "5.2.3 Advantages/Disadvantages of Globalization, Corruption, and Global Health Crises" },
      { id: "GEO_T5_2_Q1", type: "quiz", title: "⚡ Quiz 5.2: Landlocked Geography, Globalization & Development Challenges" },

      { id: "GEO_T5_TEST", type: "test", title: "🏆 Track 5 Mastery Test: Economic Activities, Globalization & Development" },

      // ==================== TRACK 6: HUMAN-ENVIRONMENT INTERACTION & GLOBAL GEOGRAPHIC CONCERNS ====================
      // 6.1 Human-Natural Environment Interactions & Sustainability
      { id: "GEO_T6_1_L1", type: "lesson", title: "6.1.1 Human-Environment Relationship, Poverty-Environment Nexus, and Environmental Degradation" },
      { id: "GEO_T6_1_L2", type: "lesson", title: "6.1.2 Persistent Environmental Problems and Sustainability Challenges" },
      { id: "GEO_T6_1_L3", type: "lesson", title: "6.1.3 Environmental Education, Environmental Movements, and Indigenous Conservation Practices" },
      { id: "GEO_T6_1_Q1", type: "quiz", title: "⚡ Quiz 6.1: Environmental Degradation, Movements & Indigenous Knowledge" },

      // 6.2 Contemporary Global & Regional Geographic Issues
      { id: "GEO_T6_2_L1", type: "lesson", title: "6.2.1 Unplanned Urbanization, Migration Impacts, and Coastal Pollution in Africa" },
      { id: "GEO_T6_2_L2", type: "lesson", title: "6.2.2 Land Degradation, Desertification, and Deforestation" },
      { id: "GEO_T6_2_L3", type: "lesson", title: "6.2.3 Climate Change, Recurring Drought, and Famine" },
      { id: "GEO_T6_2_L4", type: "lesson", title: "6.2.4 Population-Related Concerns and the Worldwide Digital Divide" },
      { id: "GEO_T6_2_Q1", type: "quiz", title: "⚡ Quiz 6.2: Desertification, Drought, Urbanization & the Digital Divide" },

      { id: "GEO_T6_TEST", type: "test", title: "🏆 Track 6 Mastery Test: Human-Environment Interaction & Global Geographic Concerns" },

      // ==================== TRACK 7: GEOGRAPHIC INQUIRY, MAP MAKING & GIS ====================
      // 7.1 Geographic Inquiry Skills & Topographic Maps
      { id: "GEO_T7_1_L1", type: "lesson", title: "7.1.1 Fundamentals of Geographic Research, Fieldwork, and Primary Data Collection" },
      { id: "GEO_T7_1_L2", type: "lesson", title: "7.1.2 Representations of Relief Features on Topographic Maps and Data Visualization (Graphs/Charts)" },
      { id: "GEO_T7_1_L3", type: "lesson", title: "7.1.3 Basic Concepts of Geographical Information Systems (GIS), Remote Sensing, and ArcMap Tools" },
      { id: "GEO_T7_1_Q1", type: "quiz", title: "⚡ Quiz 7.1: Geographic Research, Topographic Maps & GIS" },

      { id: "GEO_T7_TEST", type: "test", title: "🏆 Track 7 Mastery Test: Geographic Inquiry, Map Making & GIS" },
    ]
  },
  History: {
    lessons: [
      // ==================== TRACK 1: HISTORIOGRAPHY, HUMAN EVOLUTION & ANCIENT CIVILIZATIONS ====================
      // 1.1 The Discipline of History & Human Evolution
      { id: "HIS_T1_1_L1", type: "lesson", title: "1.1.1 Meaning of Prehistory/History, Historiography, Sources, and Dating" },
      { id: "HIS_T1_1_L2", type: "lesson", title: "1.1.2 Theories of Human Evolution and Africa’s Role in Human Origins" },
      { id: "HIS_T1_1_L3", type: "lesson", title: "1.1.3 The Stone Age and the Emergence of States" },
      { id: "HIS_T1_1_Q1", type: "quiz", title: "⚡ Quiz 1.1: Historiography, Human Evolution & Early States" },

      // 1.2 Ancient World Civilizations up to c. 500 AD
      { id: "HIS_T1_2_L1", type: "lesson", title: "1.2.1 Ancient Civilizations of Africa (Egypt and Nubia)" },
      { id: "HIS_T1_2_L2", type: "lesson", title: "1.2.2 Ancient Civilizations of Asia (Mesopotamia, Persia, India, and China)" },
      { id: "HIS_T1_2_L3", type: "lesson", title: "1.2.3 Ancient Civilizations of Europe (Greece and Rome) and Latin America (Maya and Inca/Aztec)" },
      { id: "HIS_T1_2_L4", type: "lesson", title: "1.2.4 The Rise and Spread of Christianity" },
      { id: "HIS_T1_2_Q1", type: "quiz", title: "⚡ Quiz 1.2: Ancient Civilizations & Early Christianity" },

      { id: "HIS_T1_TEST", type: "test", title: "🏆 Track 1 Mastery Test: Historiography, Human Evolution & Ancient World Civilizations" },

      // ==================== TRACK 2: MIDDLE AGES, EARLY MODERN WORLD & AGE OF REVOLUTIONS ====================
      // 2.1 The Middle Ages and Early Modern World (c. 500–1789)
      { id: "HIS_T2_1_L1", type: "lesson", title: "2.1.1 The European Middle Ages (Dark Age, Feudal Society, and Byzantine Empire)" },
      { id: "HIS_T2_1_L2", type: "lesson", title: "2.1.2 The Middle Ages in Asia (Rise of Islam, Ottoman Empire, and China’s Dynastic Cycle)" },
      { id: "HIS_T2_1_L3", type: "lesson", title: "2.1.3 Early Capitalism, Age of Exploration, Renaissance, and Reformation" },
      { id: "HIS_T2_1_L4", type: "lesson", title: "2.1.4 The Scientific Revolution and the Enlightenment" },
      { id: "HIS_T2_1_Q1", type: "quiz", title: "⚡ Quiz 2.1: Medieval World, Renaissance & Enlightenment" },

      // 2.2 The Age of Revolutions (1750s–1815)
      { id: "HIS_T2_2_L1", type: "lesson", title: "2.2.1 The Industrial Revolution and Industrial Capitalism in Europe" },
      { id: "HIS_T2_2_L2", type: "lesson", title: "2.2.2 The American War of Independence" },
      { id: "HIS_T2_2_L3", type: "lesson", title: "2.2.3 The French Revolution, Napoleonic Era, and Congress of Vienna" },
      { id: "HIS_T2_2_Q1", type: "quiz", title: "⚡ Quiz 2.2: Industrial, American & French Revolutions" },

      { id: "HIS_T2_TEST", type: "test", title: "🏆 Track 2 Mastery Test: The Middle Ages, Early Modern World & Age of Revolutions" },

      // ==================== TRACK 3: PRE-COLONIAL AFRICA & THE COLONIAL EXPERIENCE ====================
      // 3.1 Peoples and States of Africa to 1500
      { id: "HIS_T3_1_L1", type: "lesson", title: "3.1.1 Languages, Peoples, and States of North Africa (Spread of Islam)" },
      { id: "HIS_T3_1_L2", type: "lesson", title: "3.1.2 States in West, Central, Eastern, and Southern Africa" },
      { id: "HIS_T3_1_L3", type: "lesson", title: "3.1.3 Trans-Saharan Trade and Intra/Inter-Continental Relations" },
      { id: "HIS_T3_1_Q1", type: "quiz", title: "⚡ Quiz 3.1: Medieval African States & Trans-Saharan Trade" },

      // 3.2 Africa and the Outside World (1500–1880s)
      { id: "HIS_T3_2_L1", type: "lesson", title: "3.2.1 Early Contacts with the Outside World, Slavery, and the Slave Trade" },
      { id: "HIS_T3_2_L2", type: "lesson", title: "3.2.2 “Legitimate” Trade, White Settlement in South Africa, and European Explorers/Missionaries" },
      { id: "HIS_T3_2_Q1", type: "quiz", title: "⚡ Quiz 3.2: Slave Trade, Legitimate Trade & Early European Contact" },

      // 3.3 Africa and the Colonial Experience (1880s–1960s)
      { id: "HIS_T3_3_L1", type: "lesson", title: "3.3.1 Motives of Colonialism, the Scramble for Africa, and the Berlin Conference (1884–1885)" },
      { id: "HIS_T3_3_L2", type: "lesson", title: "3.3.2 Colonial Administration Systems (Company, Direct, Indirect, and Settler Rule)" },
      { id: "HIS_T3_3_L3", type: "lesson", title: "3.3.3 Early African Resistance Movements and Impacts of Colonial Rule" },
      { id: "HIS_T3_3_Q1", type: "quiz", title: "⚡ Quiz 3.3: Berlin Conference, Colonial Rule & African Resistance" },

      { id: "HIS_T3_TEST", type: "test", title: "🏆 Track 3 Mastery Test: Pre-Colonial Africa & the Colonial Experience" },

      // ==================== TRACK 4: ETHIOPIAN HISTORY — ANCIENT TIMES TO MID-19TH CENTURY ====================
      // 4.1 Peoples and States in Ethiopia and the Horn to End of 13th C.
      { id: "HIS_T4_1_L1", type: "lesson", title: "4.1.1 Language Families, Major Religions, and Settlement Patterns" },
      { id: "HIS_T4_1_L2", type: "lesson", title: "4.1.2 Pre-Aksumite States and the Aksumite Kingdom" },
      { id: "HIS_T4_1_L3", type: "lesson", title: "4.1.3 Zagwe Dynasty, Sultanate of Shewa, Kingdom of Damot, and Beta-Israel" },
      { id: "HIS_T4_1_Q1", type: "quiz", title: "⚡ Quiz 4.1: Aksum, Zagwe & Early States of Ethiopia" },

      // 4.2 States, Principalities & Population Movements (13th–16th C.)
      { id: "HIS_T4_2_L1", type: "lesson", title: "4.2.1 Restored “Solomonic” Dynasty and Muslim Sultanates" },
      { id: "HIS_T4_2_L2", type: "lesson", title: "4.2.2 Conflict Between the Christian Kingdom and Sultanate of Adal (1520s–1559)" },
      { id: "HIS_T4_2_L3", type: "lesson", title: "4.2.3 Population Movements, Gadaa System of the Oromo, Mogassa, and Gudifacha" },
      { id: "HIS_T4_2_Q1", type: "quiz", title: "⚡ Quiz 4.2: Solomonic Dynasty, Adal & Oromo Gadaa System" },

      // 4.3 Political, Social & Economic Processes (Mid-16th–Mid-19th C.)
      { id: "HIS_T4_3_L1", type: "lesson", title: "4.3.1 Peoples and States of Southern, Western, and Eastern Ethiopia (Harar, Afar, Somali)" },
      { id: "HIS_T4_3_L2", type: "lesson", title: "4.3.2 The Gondarine Period and Zemene-Mesafint (Era of Warlords)" },
      { id: "HIS_T4_3_L3", type: "lesson", title: "4.3.3 The Yejju Dynasty and the Kingdom of Shewa" },
      { id: "HIS_T4_3_Q1", type: "quiz", title: "⚡ Quiz 4.3: Gondarine Period, Zemene-Mesafint & Regional States" },

      { id: "HIS_T4_TEST", type: "test", title: "🏆 Track 4 Mastery Test: Ethiopian History — Ancient Times to Mid-19th Century" },

      // ==================== TRACK 5: MODERN WORLD HISTORY (1815–PRESENT) ====================
      // 5.1 Capitalism and Nationalism (1815–1914)
      { id: "HIS_T5_1_L1", type: "lesson", title: "5.1.1 Development and Features of Capitalism and the Industrial Revolution" },
      { id: "HIS_T5_1_L2", type: "lesson", title: "5.1.2 Nationalism and the Unifications of Italy and Germany" },
      { id: "HIS_T5_1_L3", type: "lesson", title: "5.1.3 The American Civil War and the “Eastern Question”" },
      { id: "HIS_T5_1_Q1", type: "quiz", title: "⚡ Quiz 5.1: Capitalism, Nationalism, Italy/Germany & American Civil War" },

      // 5.2 Society and Politics in the Age of World Wars (1914–1945)
      { id: "HIS_T5_2_L1", type: "lesson", title: "5.2.1 World War I, Its Settlement, and the League of Nations" },
      { id: "HIS_T5_2_L2", type: "lesson", title: "5.2.2 The 1917 Russian Revolution and the Worldwide Economic Crisis" },
      { id: "HIS_T5_2_L3", type: "lesson", title: "5.2.3 Rise of Fascism in Italy, Nazism in Germany, and World War II" },
      { id: "HIS_T5_2_Q1", type: "quiz", title: "⚡ Quiz 5.2: World Wars, Russian Revolution & Fascism" },

      // 5.3 Global and Regional Developments Since 1945
      { id: "HIS_T5_3_L1", type: "lesson", title: "5.3.1 Aftermath of WWII, Formation of the UN, and Post-War Recovery" },
      { id: "HIS_T5_3_L2", type: "lesson", title: "5.3.2 The Cold War, Non-Aligned Movement (NAM), and Situations in Asia (China, Korea, Vietnam)" },
      { id: "HIS_T5_3_L3", type: "lesson", title: "5.3.3 The Middle East (Arab-Israeli Conflict) and Dissolution of the Soviet Bloc" },
      { id: "HIS_T5_3_Q1", type: "quiz", title: "⚡ Quiz 5.3: Cold War, UN, Asia & Middle East Conflicts" },

      // 5.4 Africa Since the 1960s
      { id: "HIS_T5_4_L1", type: "lesson", title: "5.4.1 National Liberation Movements and Rise of Independent African States" },
      { id: "HIS_T5_4_L2", type: "lesson", title: "5.4.2 Apartheid in South Africa, Politics, and Economy in Independent Africa" },
      { id: "HIS_T5_4_L3", type: "lesson", title: "5.4.3 The Cold War in Africa and Pan-Africanism (OAU to African Union)" },
      { id: "HIS_T5_4_Q1", type: "quiz", title: "⚡ Quiz 5.4: African Independence, Apartheid & OAU/AU" },

      { id: "HIS_T5_TEST", type: "test", title: "🏆 Track 5 Mastery Test: Modern World History (1815–Present)" },

      // ==================== TRACK 6: MODERN & CONTEMPORARY ETHIOPIAN HISTORY ====================
      // 6.1 Ethiopia from Mid-19th Century to 1941
      { id: "HIS_T6_1_L1", type: "lesson", title: "6.1.1 19th-Century Long-Distance Trade and Cottage Industries" },
      { id: "HIS_T6_1_L2", type: "lesson", title: "6.1.2 Making of the Modern Ethiopian State (1855–1913) and Territorial Expansion" },
      { id: "HIS_T6_1_L3", type: "lesson", title: "6.1.3 External Aggression, the Victory of Adwa, and Religious Reforms" },
      { id: "HIS_T6_1_L4", type: "lesson", title: "6.1.4 Power Struggles (1906–1935), Fascist Italian Aggression, and Patriotic Resistance" },
      { id: "HIS_T6_1_Q1", type: "quiz", title: "⚡ Quiz 6.1: Modern State Formation, Adwa & Patriotic Resistance" },

      // 6.2 Ethiopia: Internal Developments and External Influences (1941–1991)
      { id: "HIS_T6_2_L1", type: "lesson", title: "6.2.1 Restoration of Imperial Rule and External Influences, Including the 1955 Constitution" },
      { id: "HIS_T6_2_L2", type: "lesson", title: "6.2.2 Early Oppositions (Peasant Revolts, 1960 Coup, and Ethiopian Student Movement)" },
      { id: "HIS_T6_2_L3", type: "lesson", title: "6.2.3 The 1974 Revolution, Rise of the Derg, and Socio-Economic Reforms" },
      { id: "HIS_T6_2_L4", type: "lesson", title: "6.2.4 Ethio-Somalia War, Eritrean Question, and Fall of the Derg Regime" },
      { id: "HIS_T6_2_Q1", type: "quiz", title: "⚡ Quiz 6.2: Imperial Rule, Student Movement, 1974 Revolution & Derg Era" },

      // 6.3 Post-1991 Developments, Indigenous Knowledge & Heritages
      { id: "HIS_T6_3_L1", type: "lesson", title: "6.3.1 Transitional Government (TGE), the 1995 Constitution, and Socio-Economic Issues" },
      { id: "HIS_T6_3_L2", type: "lesson", title: "6.3.2 Hydro-Political History of the Nile (Abay) Basin and Ethiopian Peacekeeping Missions" },
      { id: "HIS_T6_3_L3", type: "lesson", title: "6.3.3 Indigenous Knowledge Systems and Tangible/Intangible Heritages of Ethiopia" },
      { id: "HIS_T6_3_Q1", type: "quiz", title: "⚡ Quiz 6.3: Post-1991 Ethiopia, Nile Hydro-Politics & Indigenous Heritage" },

      { id: "HIS_T6_TEST", type: "test", title: "🏆 Track 6 Mastery Test: Modern & Contemporary Ethiopian History" },
    ]
  }
};
