"""
data_generator.py
------------------
Generates output/books_catalog.csv for the Smart Library project.

This version writes a FIXED, curated list of 300 real/well-known book
titles covering general fiction, GATE exam preparation, engineering,
coding/programming, history, and story/literature books in several
languages (English, Telugu, Hindi, Tamil, Kannada, Marathi, Bengali,
Sanskrit).

If you want to add/remove/edit books, just edit the BOOKS list below.
Each row is: (book_id, title, author, genre, language, publish_year,
total_copies, cost_per_copy)
"""

import csv
import os

# ---------------------------------------------------------------------
# Small seeded PRNG (deterministic, no external deps) — used only to
# assign a realistic copies-count (10-20) to the newly added books.
# ---------------------------------------------------------------------
_seed = 20260731

def _rand():
    global _seed
    _seed = (_seed * 9301 + 49297) % 233280
    return _seed / 233280

def _copies_10_20():
    return 10 + int(_rand() * 11)  # 10-20 inclusive


# =======================================================================
# ORIGINAL 60 BOOKS (general collection) — unchanged from the first
# catalog. Copies/cost as originally curated.
# =======================================================================
ORIGINAL_BOOKS = [
    (1, "The Kite Runner", "Khaled Hosseini", "Fiction", 2003, 5, 499),
    (2, "The Da Vinci Code", "Dan Brown", "Mystery/Thriller", 2003, 6, 550),
    (3, "Verity", "Colleen Hoover", "Mystery/Thriller", 2018, 4, 499),
    (4, "The Hunger Games", "Suzanne Collins", "Science Fiction", 2008, 1, 450),
    (5, "It Ends with Us", "Colleen Hoover", "Romance", 2016, 1, 499),
    (6, "Percy Jackson & the Lightning Thief", "Rick Riordan", "Fantasy", 2005, 5, 450),
    (7, "The 7 Habits of Highly Effective People", "Stephen R. Covey", "Self-Help", 1989, 1, 650),
    (8, "The Great Gatsby", "F. Scott Fitzgerald", "Fiction", 1925, 5, 350),
    (9, "Life of Pi", "Yann Martel", "Fiction", 2001, 4, 450),
    (10, "A Thousand Splendid Suns", "Khaled Hosseini", "Fiction", 2007, 5, 499),
    (11, "The Book Thief", "Markus Zusak", "Fiction", 2005, 2, 450),
    (12, "Angels & Demons", "Dan Brown", "Mystery/Thriller", 2000, 1, 499),
    (13, "Gone Girl", "Gillian Flynn", "Mystery/Thriller", 2012, 2, 499),
    (14, "Sherlock Holmes: The Complete Novels", "Arthur Conan Doyle", "Mystery/Thriller", 1927, 2, 699),
    (15, "Murder on the Orient Express", "Agatha Christie", "Mystery/Thriller", 1934, 3, 350),
    (16, "And Then There Were None", "Agatha Christie", "Mystery/Thriller", 1939, 2, 350),
    (17, "Project Hail Mary", "Andy Weir", "Science Fiction", 2021, 1, 799),
    (18, "Ready Player One", "Ernest Cline", "Science Fiction", 2011, 2, 599),
    (19, "Ender's Game", "Orson Scott Card", "Science Fiction", 1985, 5, 499),
    (20, "Foundation", "Isaac Asimov", "Science Fiction", 1951, 4, 450),
    (21, "The Fault in Our Stars", "John Green", "Romance", 2012, 5, 399),
    (22, "Me Before You", "Jojo Moyes", "Romance", 2012, 4, 450),
    (23, "The Notebook", "Nicholas Sparks", "Romance", 1996, 3, 399),
    (24, "Twilight", "Stephenie Meyer", "Romance", 2005, 1, 499),
    (25, "The Lion, the Witch and the Wardrobe", "C. S. Lewis", "Fantasy", 1950, 4, 399),
    (26, "Think Like a Monk", "Jay Shetty", "Self-Help", 2020, 4, 499),
    (27, "The Mountain Is You", "Brianna Wiest", "Self-Help", 2020, 1, 550),
    (28, "Can't Hurt Me", "David Goggins", "Self-Help", 2018, 1, 699),
    (29, "Elon Musk", "Walter Isaacson", "Biography", 2023, 2, 999),
    (30, "Steve Jobs", "Walter Isaacson", "Biography", 2011, 2, 799),
    (31, "Long Walk to Freedom", "Nelson Mandela", "Biography", 1994, 5, 499),
    (32, "Becoming", "Michelle Obama", "Biography", 2018, 3, 699),
    (33, "The Diary of a Young Girl", "Anne Frank", "Biography", 1947, 3, 350),
    (34, "A Brief History of Time", "Stephen Hawking", "Academic/Reference", 1988, 1, 599),
    (35, "Introduction to Algorithms", "Thomas H. Cormen et al.", "Academic/Reference", 1990, 4, 2500),
    (36, "The Very Hungry Caterpillar", "Eric Carle", "Children", 1969, 1, 350),
    (37, "Matilda", "Roald Dahl", "Children", 1988, 3, 399),
    (38, "The Catcher in the Rye", "J. D. Salinger", "Fiction", 1951, 2, 399),
    (39, "The Girl with the Dragon Tattoo", "Stieg Larsson", "Mystery/Thriller", 2005, 4, 550),
    (40, "Neuromancer", "William Gibson", "Science Fiction", 1984, 1, 499),
    (41, "I, Robot", "Isaac Asimov", "Science Fiction", 1950, 3, 399),
    (42, "The Name of the Wind", "Patrick Rothfuss", "Fantasy", 2007, 5, 699),
    (43, "Eragon", "Christopher Paolini", "Fantasy", 2002, 4, 499),
    (44, "The Way of Kings", "Brandon Sanderson", "Fantasy", 2010, 1, 899),
    (45, "Eat That Frog!", "Brian Tracy", "Self-Help", 2001, 4, 399),
    (46, "Einstein: His Life and Universe", "Walter Isaacson", "Biography", 2007, 3, 799),
    (47, "Computer Networks", "Andrew S. Tanenbaum", "Academic/Reference", 1981, 1, 900),
    (48, "Operating System Concepts", "Abraham Silberschatz et al.", "Academic/Reference", 1982, 3, 1200),
    (49, "Goodnight Moon", "Margaret Wise Brown", "Children", 1947, 1, 299),
    (50, "The Cat in the Hat", "Dr. Seuss", "Children", 1957, 3, 299),
    (51, "Pride and Prejudice", "Jane Austen", "Romance", 1813, 1, 199),
    (52, "The Hobbit", "J.R.R. Tolkien", "Fantasy", 1937, 1, 399),
    (53, "Sapiens: A Brief History of Humankind", "Yuval Noah Harari", "History", 2011, 2, 599),
    (54, "Sherlock Holmes: A Study in Scarlet", "Arthur Conan Doyle", "Mystery/Thriller", 1887, 2, 199),
    (55, "1984", "George Orwell", "Fiction", 1949, 1, 250),
    (56, "Rich Dad Poor Dad", "Robert Kiyosaki", "Self-Help", 1997, 4, 299),
    (57, "Clean Code", "Robert C. Martin", "Academic/Reference", 2008, 4, 899),
    (58, "Alice's Adventures in Wonderland", "Lewis Carroll", "Children", 1865, 3, 199),
    (59, "The Silent Patient", "Alex Michaelides", "Mystery/Thriller", 2019, 5, 350),
    (60, "The Wright Brothers", "David McCullough", "Biography", 2015, 3, 499),
]
# Add language='English' to every original entry
ORIGINAL_BOOKS = [(bid, t, a, g, "English", y, c, p) for (bid, t, a, g, y, c, p) in ORIGINAL_BOOKS]


# =======================================================================
# NEW BOOKS — 240 titles across GATE prep, engineering, coding, history,
# and story/literature (multiple languages). Format per row:
# (title, author, genre, language, year, cost)
# Copies are assigned automatically (10-20) below.
# =======================================================================
NEW_BOOKS = []

# ---------------- GATE Preparation (46) ----------------
NEW_BOOKS += [
    ("GATE 2026: Computer Science and Information Technology", "Made Easy Publications", "GATE Preparation", "English", 2025, 650),
    ("GATE Guide: Computer Science and IT", "GATE Academy", "GATE Preparation", "English", 2025, 599),
    ("GATE Previous Year Solved Papers: Computer Science", "Arihant Experts", "GATE Preparation", "English", 2025, 450),
    ("GATE Computer Science: Data Structures and Algorithms", "R.K. Kanodia", "GATE Preparation", "English", 2024, 499),
    ("GATE Computer Science: Theory of Computation", "Made Easy Publications", "GATE Preparation", "English", 2024, 499),
    ("GATE Computer Science: Operating Systems and DBMS", "GATE Academy", "GATE Preparation", "English", 2024, 550),
    ("GATE 2026: Electronics and Communication Engineering", "Made Easy Publications", "GATE Preparation", "English", 2025, 699),
    ("GATE Guide: Electronics and Communication", "GATE Academy", "GATE Preparation", "English", 2025, 599),
    ("GATE ECE: Previous Year Solved Papers", "Arihant Experts", "GATE Preparation", "English", 2025, 450),
    ("GATE ECE: Analog and Digital Circuits", "R.K. Kanodia", "GATE Preparation", "English", 2024, 499),
    ("GATE 2026: Electrical Engineering", "Made Easy Publications", "GATE Preparation", "English", 2025, 699),
    ("GATE Guide: Electrical Engineering", "GATE Academy", "GATE Preparation", "English", 2025, 599),
    ("GATE EE: Previous Year Solved Papers", "Arihant Experts", "GATE Preparation", "English", 2025, 450),
    ("GATE Electrical Engineering: Power Systems", "R.K. Kanodia", "GATE Preparation", "English", 2024, 499),
    ("GATE 2026: Mechanical Engineering", "Made Easy Publications", "GATE Preparation", "English", 2025, 699),
    ("GATE Guide: Mechanical Engineering", "GATE Academy", "GATE Preparation", "English", 2025, 599),
    ("GATE ME: Previous Year Solved Papers", "Arihant Experts", "GATE Preparation", "English", 2025, 450),
    ("GATE Mechanical Engineering: Theory of Machines", "R.K. Kanodia", "GATE Preparation", "English", 2024, 499),
    ("GATE 2026: Civil Engineering", "Made Easy Publications", "GATE Preparation", "English", 2025, 699),
    ("GATE Guide: Civil Engineering", "GATE Academy", "GATE Preparation", "English", 2025, 599),
    ("GATE CE: Previous Year Solved Papers", "Arihant Experts", "GATE Preparation", "English", 2025, 450),
    ("GATE Civil Engineering: Structural Analysis", "R.K. Kanodia", "GATE Preparation", "English", 2024, 499),
    ("GATE 2026: Instrumentation Engineering", "Nodia & Company", "GATE Preparation", "English", 2025, 599),
    ("GATE Instrumentation: Previous Year Solved Papers", "Arihant Experts", "GATE Preparation", "English", 2025, 450),
    ("GATE 2026: Chemical Engineering", "Made Easy Publications", "GATE Preparation", "English", 2025, 650),
    ("GATE Chemical Engineering: Previous Year Papers", "GATE Academy", "GATE Preparation", "English", 2025, 450),
    ("GATE Engineering Mathematics", "R.K. Kanodia", "GATE Preparation", "English", 2024, 499),
    ("GATE Engineering Mathematics: Made Easy", "Made Easy Publications", "GATE Preparation", "English", 2024, 499),
    ("GATE General Aptitude", "Arihant Experts", "GATE Preparation", "English", 2024, 299),
    ("GATE General Aptitude and Verbal Ability", "Made Easy Publications", "GATE Preparation", "English", 2024, 299),
    ("GATE Data Structures and Algorithms", "GATE Academy", "GATE Preparation", "English", 2024, 499),
    ("GATE Digital Logic Design", "R.K. Kanodia", "GATE Preparation", "English", 2024, 450),
    ("GATE Computer Networks", "Made Easy Publications", "GATE Preparation", "English", 2024, 450),
    ("GATE Compiler Design", "GATE Academy", "GATE Preparation", "English", 2024, 450),
    ("GATE Computer Organization and Architecture", "R.K. Kanodia", "GATE Preparation", "English", 2024, 450),
    ("GATE Signals and Systems", "Made Easy Publications", "GATE Preparation", "English", 2024, 450),
    ("GATE Control Systems", "GATE Academy", "GATE Preparation", "English", 2024, 450),
    ("GATE Strength of Materials", "R.K. Kanodia", "GATE Preparation", "English", 2024, 450),
    ("GATE Fluid Mechanics", "Made Easy Publications", "GATE Preparation", "English", 2024, 450),
    ("GATE Thermodynamics", "GATE Academy", "GATE Preparation", "English", 2024, 450),
    ("GATE Heat Transfer", "R.K. Kanodia", "GATE Preparation", "English", 2024, 450),
    ("GATE Machine Design", "Made Easy Publications", "GATE Preparation", "English", 2024, 450),
    ("GATE Environmental Engineering", "Arihant Experts", "GATE Preparation", "English", 2024, 450),
    ("GATE Geotechnical Engineering", "GATE Academy", "GATE Preparation", "English", 2024, 450),
    ("GATE Power Electronics", "R.K. Kanodia", "GATE Preparation", "English", 2024, 450),
    ("GATE Mock Test Series: Computer Science", "Made Easy Publications", "GATE Preparation", "English", 2025, 399),
]

# ---------------- Engineering (41) ----------------
NEW_BOOKS += [
    ("Engineering Mechanics", "R.S. Khurmi", "Engineering", "English", 2010, 450),
    ("Strength of Materials", "R.K. Bansal", "Engineering", "English", 2010, 499),
    ("Fluid Mechanics and Hydraulic Machines", "R.K. Bansal", "Engineering", "English", 2010, 550),
    ("Thermodynamics: An Engineering Approach", "Yunus A. Cengel", "Engineering", "English", 2014, 899),
    ("Heat and Mass Transfer", "R.K. Rajput", "Engineering", "English", 2012, 550),
    ("Theory of Machines", "R.S. Khurmi", "Engineering", "English", 2010, 499),
    ("Machine Design", "V.B. Bhandari", "Engineering", "English", 2010, 599),
    ("Electrical Machines", "P.S. Bimbhra", "Engineering", "English", 2011, 599),
    ("Power System Analysis", "Hadi Saadat", "Engineering", "English", 2010, 799),
    ("Control Systems Engineering", "Norman S. Nise", "Engineering", "English", 2015, 899),
    ("Digital Signal Processing", "John G. Proakis", "Engineering", "English", 2013, 899),
    ("Electronic Devices and Circuit Theory", "Robert Boylestad", "Engineering", "English", 2012, 799),
    ("Microelectronic Circuits", "Adel S. Sedra", "Engineering", "English", 2014, 999),
    ("Signals and Systems", "Alan V. Oppenheim", "Engineering", "English", 1996, 799),
    ("Digital Logic and Computer Design", "M. Morris Mano", "Engineering", "English", 1979, 599),
    ("Concrete Technology", "M.S. Shetty", "Engineering", "English", 2005, 499),
    ("Surveying", "B.C. Punmia", "Engineering", "English", 2005, 550),
    ("Structural Analysis", "R.C. Hibbeler", "Engineering", "English", 2011, 899),
    ("Geotechnical Engineering", "Braja M. Das", "Engineering", "English", 2010, 799),
    ("Environmental Engineering", "Howard S. Peavy", "Engineering", "English", 1985, 599),
    ("Chemical Reaction Engineering", "Octave Levenspiel", "Engineering", "English", 1999, 799),
    ("Mass Transfer Operations", "Robert E. Treybal", "Engineering", "English", 1980, 799),
    ("Process Heat Transfer", "Donald Q. Kern", "Engineering", "English", 1950, 799),
    ("Instrumentation Devices and Systems", "C.S. Rangan", "Engineering", "English", 1992, 499),
    ("Industrial Instrumentation", "Alan S. Morris", "Engineering", "English", 2001, 699),
    ("Basic Electrical Engineering", "V.K. Mehta", "Engineering", "English", 2005, 399),
    ("Engineering Thermodynamics", "P.K. Nag", "Engineering", "English", 2005, 599),
    ("Automobile Engineering", "Kirpal Singh", "Engineering", "English", 2005, 550),
    ("Refrigeration and Air Conditioning", "C.P. Arora", "Engineering", "English", 2000, 599),
    ("Production Technology", "R.K. Jain", "Engineering", "English", 2005, 499),
    ("Engineering Metallurgy", "R.A. Higgins", "Engineering", "English", 1993, 599),
    ("Kinematics of Machines", "S.S. Rattan", "Engineering", "English", 2009, 499),
    ("Mechanical Vibrations", "Singiresu S. Rao", "Engineering", "English", 2010, 799),
    ("Power Plant Engineering", "P.K. Nag", "Engineering", "English", 2008, 599),
    ("Renewable Energy Technologies", "S.N. Sapali", "Engineering", "English", 2013, 499),
    ("Water Resources Engineering", "Larry W. Mays", "Engineering", "English", 2010, 799),
    ("Transportation Engineering", "S.K. Khanna", "Engineering", "English", 2000, 499),
    ("Foundation Engineering", "P.C. Varghese", "Engineering", "English", 2005, 550),
    ("Building Materials and Construction", "S.K. Duggal", "Engineering", "English", 2008, 499),
    ("Engineering Drawing", "N.D. Bhatt", "Engineering", "English", 1949, 399),
    ("Introduction to Linear Algebra", "Gilbert Strang", "Engineering", "English", 2016, 899),
]

# ---------------- Coding / Programming (42) ----------------
NEW_BOOKS += [
    ("The C Programming Language", "Brian W. Kernighan & Dennis M. Ritchie", "Coding/Programming", "English", 1978, 499),
    ("Let Us C", "Yashavant Kanetkar", "Coding/Programming", "English", 1996, 399),
    ("Let Us C++", "Yashavant Kanetkar", "Coding/Programming", "English", 2003, 399),
    ("Programming in ANSI C", "E. Balagurusamy", "Coding/Programming", "English", 1988, 399),
    ("Object-Oriented Programming with C++", "E. Balagurusamy", "Coding/Programming", "English", 1997, 450),
    ("Java: The Complete Reference", "Herbert Schildt", "Coding/Programming", "English", 1996, 799),
    ("Head First Java", "Kathy Sierra & Bert Bates", "Coding/Programming", "English", 2003, 699),
    ("Effective Java", "Joshua Bloch", "Coding/Programming", "English", 2001, 699),
    ("C++: The Complete Reference", "Herbert Schildt", "Coding/Programming", "English", 1995, 799),
    ("Python Crash Course", "Eric Matthes", "Coding/Programming", "English", 2015, 699),
    ("Learning Python", "Mark Lutz", "Coding/Programming", "English", 2009, 899),
    ("Fluent Python", "Luciano Ramalho", "Coding/Programming", "English", 2015, 899),
    ("Automate the Boring Stuff with Python", "Al Sweigart", "Coding/Programming", "English", 2015, 599),
    ("Eloquent JavaScript", "Marijn Haverbeke", "Coding/Programming", "English", 2011, 599),
    ("JavaScript: The Good Parts", "Douglas Crockford", "Coding/Programming", "English", 2008, 499),
    ("You Don't Know JS", "Kyle Simpson", "Coding/Programming", "English", 2014, 499),
    ("Cracking the Coding Interview", "Gayle Laakmann McDowell", "Coding/Programming", "English", 2008, 699),
    ("Design Patterns: Elements of Reusable Object-Oriented Software", "Erich Gamma et al.", "Coding/Programming", "English", 1994, 899),
    ("The Pragmatic Programmer", "Andrew Hunt & David Thomas", "Coding/Programming", "English", 1999, 699),
    ("Structure and Interpretation of Computer Programs", "Harold Abelson & Gerald Jay Sussman", "Coding/Programming", "English", 1985, 799),
    ("Grokking Algorithms", "Aditya Bhargava", "Coding/Programming", "English", 2016, 599),
    ("The Rust Programming Language", "Steve Klabnik & Carol Nichols", "Coding/Programming", "English", 2018, 699),
    ("Data Structures Using C", "Reema Thareja", "Coding/Programming", "English", 2011, 450),
    ("Database System Concepts", "Silberschatz, Korth & Sudarshan", "Coding/Programming", "English", 1997, 899),
    ("Computer Networking: A Top-Down Approach", "James Kurose & Keith Ross", "Coding/Programming", "English", 2000, 899),
    ("Artificial Intelligence: A Modern Approach", "Stuart Russell & Peter Norvig", "Coding/Programming", "English", 1995, 999),
    ("Machine Learning", "Tom M. Mitchell", "Coding/Programming", "English", 1997, 799),
    ("Hands-On Machine Learning", "Aurelien Geron", "Coding/Programming", "English", 2017, 999),
    ("Deep Learning", "Ian Goodfellow, Yoshua Bengio & Aaron Courville", "Coding/Programming", "English", 2016, 999),
    ("The Web Application Hacker's Handbook", "Dafydd Stuttard & Marcus Pinto", "Coding/Programming", "English", 2007, 899),
    ("Computer Organization and Design", "David A. Patterson & John L. Hennessy", "Coding/Programming", "English", 1994, 999),
    ("Compilers: Principles, Techniques, and Tools", "Alfred V. Aho et al.", "Coding/Programming", "English", 1986, 999),
    ("Introduction to the Theory of Computation", "Michael Sipser", "Coding/Programming", "English", 1996, 799),
    ("Discrete Mathematics and Its Applications", "Kenneth H. Rosen", "Coding/Programming", "English", 1988, 899),
    ("Head First Design Patterns", "Eric Freeman & Elisabeth Robson", "Coding/Programming", "English", 2004, 699),
    ("Refactoring", "Martin Fowler", "Coding/Programming", "English", 1999, 799),
    ("Data Structures and Algorithms in Java", "Robert Lafore", "Coding/Programming", "English", 1998, 699),
    ("HTML and CSS: Design and Build Websites", "Jon Duckett", "Coding/Programming", "English", 2011, 599),
    ("Learning React", "Alex Banks & Eve Porcello", "Coding/Programming", "English", 2017, 699),
    ("Node.js Design Patterns", "Mario Casciaro", "Coding/Programming", "English", 2014, 699),
    ("Algorithms", "Robert Sedgewick & Kevin Wayne", "Coding/Programming", "English", 2011, 999),
    ("The Little Schemer", "Daniel P. Friedman & Matthias Felleisen", "Coding/Programming", "English", 1974, 599),
]

# ---------------- History (21) — English, Telugu, Hindi ----------------
NEW_BOOKS += [
    ("A History of India", "Romila Thapar", "History", "English", 1966, 499),
    ("India After Gandhi", "Ramachandra Guha", "History", "English", 2007, 699),
    ("The Discovery of India", "Jawaharlal Nehru", "History", "English", 1946, 499),
    ("Guns, Germs, and Steel", "Jared Diamond", "History", "English", 1997, 599),
    ("A People's History of the United States", "Howard Zinn", "History", "English", 1980, 699),
    ("The Story of Civilization", "Will Durant", "History", "English", 1935, 999),
    ("The Wonder That Was India", "A.L. Basham", "History", "English", 1954, 599),
    ("The Silk Roads", "Peter Frankopan", "History", "English", 2015, 699),
    ("SPQR: A History of Ancient Rome", "Mary Beard", "History", "English", 2015, 699),
    ("The Wars of the Roses", "Alison Weir", "History", "English", 1995, 599),
    ("Freedom at Midnight", "Larry Collins & Dominique Lapierre", "History", "English", 1975, 599),
    ("The Anarchy", "William Dalrymple", "History", "English", 2019, 699),
    ("A Brief History of Everyone Who Ever Lived", "Adam Rutherford", "History", "English", 2016, 599),
    ("ఆంధ్రుల చరిత్ర", "కేతవరపు వెంకటరమణయ్య", "History", "Telugu", 1950, 350),
    ("కాకతీయుల చరిత్ర", "బి.వి. కృష్ణారావు", "History", "Telugu", 1955, 350),
    ("విజయనగర సామ్రాజ్యం", "నేలటూరి వెంకటరమణయ్య", "History", "Telugu", 1935, 350),
    ("తెలుగు వారి చరిత్ర", "సురవరం ప్రతాపరెడ్డి", "History", "Telugu", 1950, 350),
    ("भारत का इतिहास", "आर.सी. मजूमदार", "History", "Hindi", 1960, 350),
    ("स्वतंत्रता संग्राम का इतिहास", "बिपिन चंद्र", "History", "Hindi", 1988, 399),
    ("मुग़ल साम्राज्य का इतिहास", "सतीश चंद्र", "History", "Hindi", 1990, 399),
    ("प्राचीन भारत का इतिहास", "उपिंदर सिंह", "History", "Hindi", 2008, 450),
]

# ---------------- Story / Regional Literature (70) ----------------
NEW_BOOKS += [
    # Telugu (16)
    ("వేయిపడగలు", "విశ్వనాథ సత్యనారాయణ", "Regional Literature", "Telugu", 1934, 299),
    ("మాలపల్లి", "ఉన్నవ లక్ష్మీనారాయణ", "Regional Literature", "Telugu", 1922, 299),
    ("కన్యాశుల్కం", "గురజాడ అప్పారావు", "Regional Literature", "Telugu", 1892, 299),
    ("బారిష్టర్ పార్వతీశం", "మొక్కపాటి నరసింహశాస్త్రి", "Regional Literature", "Telugu", 1924, 299),
    ("చివరకు మిగిలేది", "బుచ్చిబాబు", "Regional Literature", "Telugu", 1946, 299),
    ("అమరావతి కథలు", "సత్యం శంకరమంచి", "Regional Literature", "Telugu", 1978, 299),
    ("మహాప్రస్థానం", "శ్రీశ్రీ", "Regional Literature", "Telugu", 1950, 250),
    ("అసమర్థుని జీవయాత్ర", "గోపిచంద్", "Regional Literature", "Telugu", 1947, 299),
    ("రామాయణ కల్పవృక్షం", "విశ్వనాథ సత్యనారాయణ", "Regional Literature", "Telugu", 1958, 399),
    ("మైదానం", "చలం", "Regional Literature", "Telugu", 1927, 250),
    ("మనుచరిత్ర", "అల్లసాని పెద్దన", "Regional Literature", "Telugu", 1519, 299),
    ("ఆముక్తమాల్యద", "శ్రీకృష్ణదేవరాయలు", "Regional Literature", "Telugu", 1520, 350),
    ("వసుచరిత్ర", "భట్టుమూర్తి", "Regional Literature", "Telugu", 1550, 299),
    ("పారిజాతాపహరణం", "నంది తిమ్మన", "Regional Literature", "Telugu", 1530, 299),
    ("గబ్బిలం", "గుర్రం జాషువా", "Regional Literature", "Telugu", 1941, 250),
    ("పంచతంత్ర కథలు", "విష్ణుశర్మ (తెలుగు అనువాదం)", "Regional Literature", "Telugu", 2010, 199),
    # Hindi (20)
    ("गोदान", "मुंशी प्रेमचंद", "Regional Literature", "Hindi", 1936, 250),
    ("गबन", "मुंशी प्रेमचंद", "Regional Literature", "Hindi", 1931, 250),
    ("निर्मला", "मुंशी प्रेमचंद", "Regional Literature", "Hindi", 1925, 250),
    ("रंगभूमि", "मुंशी प्रेमचंद", "Regional Literature", "Hindi", 1925, 299),
    ("चंद्रकांता", "देवकीनंदन खत्री", "Regional Literature", "Hindi", 1888, 299),
    ("राग दरबारी", "श्रीलाल शुक्ल", "Regional Literature", "Hindi", 1968, 350),
    ("मधुशाला", "हरिवंश राय बच्चन", "Regional Literature", "Hindi", 1935, 250),
    ("कामायनी", "जयशंकर प्रसाद", "Regional Literature", "Hindi", 1936, 299),
    ("तमस", "भीष्म साहनी", "Regional Literature", "Hindi", 1974, 350),
    ("आधा गांव", "राही मासूम रज़ा", "Regional Literature", "Hindi", 1966, 299),
    ("मैला आंचल", "फणीश्वर नाथ रेणु", "Regional Literature", "Hindi", 1954, 299),
    ("गुनाहों का देवता", "धर्मवीर भारती", "Regional Literature", "Hindi", 1949, 299),
    ("यामा", "महादेवी वर्मा", "Regional Literature", "Hindi", 1940, 250),
    ("कफ़न", "मुंशी प्रेमचंद", "Regional Literature", "Hindi", 1936, 199),
    ("सूरदास की काव्य रचनाएँ", "सूरदास", "Regional Literature", "Hindi", 1550, 250),
    ("रामचरितमानस", "तुलसीदास", "Regional Literature", "Hindi", 1574, 350),
    ("कबीर के दोहे", "कबीर दास", "Regional Literature", "Hindi", 1500, 199),
    ("मीराबाई के पद", "मीराबाई", "Regional Literature", "Hindi", 1550, 199),
    ("झूठा सच", "यशपाल", "Regional Literature", "Hindi", 1958, 350),
    ("अकबर बीरबल की कहानियाँ", "जनश्रुति", "Regional Literature", "Hindi", 2000, 150),
    # Tamil (8)
    ("பொன்னியின் செல்வன்", "கல்கி கிருஷ்ணமூர்த்தி", "Regional Literature", "Tamil", 1955, 399),
    ("சிவகாமியின் சபதம்", "கல்கி கிருஷ்ணமூர்த்தி", "Regional Literature", "Tamil", 1944, 399),
    ("பார்த்திபன் கனவு", "கல்கி கிருஷ்ணமூர்த்தி", "Regional Literature", "Tamil", 1941, 350),
    ("திருக்குறள்", "திருவள்ளுவர்", "Regional Literature", "Tamil", -30, 250),
    ("சிலப்பதிகாரம்", "இளங்கோ அடிகள்", "Regional Literature", "Tamil", 200, 299),
    ("மணிமேகலை", "சீத்தலைச் சாத்தனார்", "Regional Literature", "Tamil", 250, 299),
    ("கம்ப ராமாயணம்", "கம்பர்", "Regional Literature", "Tamil", 1100, 350),
    ("குயில் பாட்டு", "சுப்ரமணிய பாரதி", "Regional Literature", "Tamil", 1912, 199),
    # Kannada (6)
    ("ಮಲೆಗಳಲ್ಲಿ ಮದುಮಗಳು", "ಕುವೆಂಪು", "Regional Literature", "Kannada", 1967, 350),
    ("ಕಾನೂರು ಹೆಗ್ಗಡತಿ", "ಕುವೆಂಪು", "Regional Literature", "Kannada", 1936, 350),
    ("ಚೋಮನ ದುಡಿ", "ಕೆ. ಶಿವರಾಮ ಕಾರಂತ", "Regional Literature", "Kannada", 1933, 299),
    ("ಮೂಕಜ್ಜಿಯ ಕನಸುಗಳು", "ಕೆ. ಶಿವರಾಮ ಕಾರಂತ", "Regional Literature", "Kannada", 1968, 299),
    ("ಗ್ರಾಮಾಯಣ", "ಎಸ್.ಎಲ್. ಭೈರಪ್ಪ", "Regional Literature", "Kannada", 1976, 299),
    ("ಪರ್ವ", "ಎಸ್.ಎಲ್. ಭೈರಪ್ಪ", "Regional Literature", "Kannada", 1979, 399),
    # Marathi (6)
    ("श्यामची आई", "साने गुरुजी", "Regional Literature", "Marathi", 1935, 250),
    ("ययाति", "वि. स. खांडेकर", "Regional Literature", "Marathi", 1959, 350),
    ("मृत्युंजय", "शिवाजी सावंत", "Regional Literature", "Marathi", 1967, 399),
    ("स्वामी", "रणजीत देसाई", "Regional Literature", "Marathi", 1962, 350),
    ("कोसला", "भालचंद्र नेमाडे", "Regional Literature", "Marathi", 1963, 299),
    ("बटाट्याची चाळ", "पु. ल. देशपांडे", "Regional Literature", "Marathi", 1958, 299),
    # Bengali (8)
    ("পথের পাঁচালী", "বিভূতিভূষণ বন্দ্যোপাধ্যায়", "Regional Literature", "Bengali", 1929, 299),
    ("দেবদাস", "শরৎচন্দ্র চট্টোপাধ্যায়", "Regional Literature", "Bengali", 1917, 250),
    ("গোরা", "রবীন্দ্রনাথ ঠাকুর", "Regional Literature", "Bengali", 1910, 350),
    ("গীতাঞ্জলি", "রবীন্দ্রনাথ ঠাকুর", "Regional Literature", "Bengali", 1910, 250),
    ("চোখের বালি", "রবীন্দ্রনাথ ঠাকুর", "Regional Literature", "Bengali", 1903, 299),
    ("আরণ্যক", "বিভূতিভূষণ বন্দ্যোপাধ্যায়", "Regional Literature", "Bengali", 1939, 299),
    ("পরিণীতা", "শরৎচন্দ্র চট্টোপাধ্যায়", "Regional Literature", "Bengali", 1914, 250),
    ("ফেলুদা সমগ্র", "সত্যজিৎ রায়", "Regional Literature", "Bengali", 1965, 399),
    # Sanskrit (6)
    ("मेघदूतम्", "कालिदास", "Regional Literature", "Sanskrit", -50, 299),
    ("अभिज्ञानशाकुन्तलम्", "कालिदास", "Regional Literature", "Sanskrit", -50, 299),
    ("रघुवंशम्", "कालिदास", "Regional Literature", "Sanskrit", -50, 299),
    ("पञ्चतन्त्रम्", "विष्णुशर्मा", "Regional Literature", "Sanskrit", 300, 250),
    ("हितोपदेशः", "नारायण पंडित", "Regional Literature", "Sanskrit", 800, 250),
    ("कुमारसंभवम्", "कालिदास", "Regional Literature", "Sanskrit", -50, 299),
]

# ---------------- Children's Books & Poetry (20) ----------------
NEW_BOOKS += [
    # Telugu Children (5)
    ("బాలల రామాయణం", "సేకరణ", "Children", "Telugu", 2015, 199),
    ("చందమామ కథలు", "చందమామ సంపాదకవర్గం", "Children", "Telugu", 1990, 150),
    ("తెనాలి రామకృష్ణ కథలు", "జానపద కథలు", "Children", "Telugu", 2010, 150),
    ("అక్బర్ బీర్బల్ కథలు", "జానపద కథలు", "Children", "Telugu", 2010, 150),
    ("బేతాళ కథలు", "సేకరణ", "Children", "Telugu", 2008, 199),
    # Hindi Children (5)
    ("पंचतंत्र की कहानियाँ", "विष्णु शर्मा", "Children", "Hindi", 2010, 150),
    ("तेनालीराम की कहानियाँ", "जनश्रुति", "Children", "Hindi", 2010, 150),
    ("चंदामामा हिंदी कहानियाँ", "चंदामामा संपादक मंडल", "Children", "Hindi", 1990, 150),
    ("बच्चों की रामायण", "गीता प्रेस संपादित", "Children", "Hindi", 2005, 199),
    ("जातक कथाएँ", "बौद्ध साहित्य संकलन", "Children", "Hindi", 2008, 150),
    # English Children (5)
    ("The Jungle Book", "Rudyard Kipling", "Children", "English", 1894, 299),
    ("Panchatantra: Fables", "Vishnu Sharma (English translation)", "Children", "English", 2006, 250),
    ("Grimm's Fairy Tales", "Jacob and Wilhelm Grimm", "Children", "English", 1812, 299),
    ("Aesop's Fables", "Aesop", "Children", "English", -560, 250),
    ("Tales from Shakespeare", "Charles and Mary Lamb", "Children", "English", 1807, 299),
    # Poetry (5, mixed languages)
    ("The Rubaiyat of Omar Khayyam", "Omar Khayyam (trans. Edward FitzGerald)", "Poetry", "English", 1859, 299),
    ("Leaves of Grass", "Walt Whitman", "Poetry", "English", 1855, 350),
    ("The Waste Land", "T.S. Eliot", "Poetry", "English", 1922, 299),
    ("Ghalib Ki Shayari", "Mirza Ghalib", "Poetry", "Hindi", 1850, 250),
    ("Kaifi Aur Main", "Kaifi Azmi", "Poetry", "Hindi", 2000, 250),
]

# Assign sequential IDs (61-300) and randomized copies (10-20) to all new books
NEW_BOOKS_FULL = []
next_id = 61
for (title, author, genre, language, year, cost) in NEW_BOOKS:
    NEW_BOOKS_FULL.append((next_id, title, author, genre, language, year, _copies_10_20(), cost))
    next_id += 1

BOOKS = ORIGINAL_BOOKS + NEW_BOOKS_FULL

COLUMNS = [
    "book_id", "title", "author", "genre", "language",
    "publish_year", "total_copies", "cost_per_copy",
]


def generate_library_data(output_dir="output"):
    """Writes the fixed 300-book catalog to output/books_catalog.csv"""
    os.makedirs(output_dir, exist_ok=True)
    csv_path = os.path.join(output_dir, "books_catalog.csv")

    with open(csv_path, "w", newline="", encoding="utf-8") as f:
        writer = csv.writer(f)
        writer.writerow(COLUMNS)
        writer.writerows(BOOKS)

    print(f"Saved {len(BOOKS)} books -> {csv_path}")
    return csv_path


if __name__ == "__main__":
    generate_library_data()
