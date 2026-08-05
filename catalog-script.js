const baseBooks = [
  {id:1, title:"The Kite Runner", author:"Khaled Hosseini", genre:"Fiction", language:"English", year:2003, copies:5, cost:499},
  {id:2, title:"The Da Vinci Code", author:"Dan Brown", genre:"Mystery/Thriller", language:"English", year:2003, copies:6, cost:550},
  {id:3, title:"Verity", author:"Colleen Hoover", genre:"Mystery/Thriller", language:"English", year:2018, copies:4, cost:499},
  {id:4, title:"The Hunger Games", author:"Suzanne Collins", genre:"Science Fiction", language:"English", year:2008, copies:1, cost:450},
  {id:5, title:"It Ends with Us", author:"Colleen Hoover", genre:"Romance", language:"English", year:2016, copies:1, cost:499},
  {id:6, title:"Percy Jackson & the Lightning Thief", author:"Rick Riordan", genre:"Fantasy", language:"English", year:2005, copies:5, cost:450},
  {id:7, title:"The 7 Habits of Highly Effective People", author:"Stephen R. Covey", genre:"Self-Help", language:"English", year:1989, copies:1, cost:650},
  {id:8, title:"The Great Gatsby", author:"F. Scott Fitzgerald", genre:"Fiction", language:"English", year:1925, copies:5, cost:350},
  {id:9, title:"Life of Pi", author:"Yann Martel", genre:"Fiction", language:"English", year:2001, copies:4, cost:450},
  {id:10, title:"A Thousand Splendid Suns", author:"Khaled Hosseini", genre:"Fiction", language:"English", year:2007, copies:5, cost:499},
  {id:11, title:"The Book Thief", author:"Markus Zusak", genre:"Fiction", language:"English", year:2005, copies:2, cost:450},
  {id:12, title:"Angels & Demons", author:"Dan Brown", genre:"Mystery/Thriller", language:"English", year:2000, copies:1, cost:499},
  {id:13, title:"Gone Girl", author:"Gillian Flynn", genre:"Mystery/Thriller", language:"English", year:2012, copies:2, cost:499},
  {id:14, title:"Sherlock Holmes: The Complete Novels", author:"Arthur Conan Doyle", genre:"Mystery/Thriller", language:"English", year:1927, copies:2, cost:699},
  {id:15, title:"Murder on the Orient Express", author:"Agatha Christie", genre:"Mystery/Thriller", language:"English", year:1934, copies:3, cost:350},
  {id:16, title:"And Then There Were None", author:"Agatha Christie", genre:"Mystery/Thriller", language:"English", year:1939, copies:2, cost:350},
  {id:17, title:"Project Hail Mary", author:"Andy Weir", genre:"Science Fiction", language:"English", year:2021, copies:1, cost:799},
  {id:18, title:"Ready Player One", author:"Ernest Cline", genre:"Science Fiction", language:"English", year:2011, copies:2, cost:599},
  {id:19, title:"Ender's Game", author:"Orson Scott Card", genre:"Science Fiction", language:"English", year:1985, copies:5, cost:499},
  {id:20, title:"Foundation", author:"Isaac Asimov", genre:"Science Fiction", language:"English", year:1951, copies:4, cost:450},
  {id:21, title:"The Fault in Our Stars", author:"John Green", genre:"Romance", language:"English", year:2012, copies:5, cost:399},
  {id:22, title:"Me Before You", author:"Jojo Moyes", genre:"Romance", language:"English", year:2012, copies:4, cost:450},
  {id:23, title:"The Notebook", author:"Nicholas Sparks", genre:"Romance", language:"English", year:1996, copies:3, cost:399},
  {id:24, title:"Twilight", author:"Stephenie Meyer", genre:"Romance", language:"English", year:2005, copies:1, cost:499},
  {id:25, title:"The Lion, the Witch and the Wardrobe", author:"C. S. Lewis", genre:"Fantasy", language:"English", year:1950, copies:4, cost:399},
  {id:26, title:"Think Like a Monk", author:"Jay Shetty", genre:"Self-Help", language:"English", year:2020, copies:4, cost:499},
  {id:27, title:"The Mountain Is You", author:"Brianna Wiest", genre:"Self-Help", language:"English", year:2020, copies:1, cost:550},
  {id:28, title:"Can't Hurt Me", author:"David Goggins", genre:"Self-Help", language:"English", year:2018, copies:1, cost:699},
  {id:29, title:"Elon Musk", author:"Walter Isaacson", genre:"Biography", language:"English", year:2023, copies:2, cost:999},
  {id:30, title:"Steve Jobs", author:"Walter Isaacson", genre:"Biography", language:"English", year:2011, copies:2, cost:799},
  {id:31, title:"Long Walk to Freedom", author:"Nelson Mandela", genre:"Biography", language:"English", year:1994, copies:5, cost:499},
  {id:32, title:"Becoming", author:"Michelle Obama", genre:"Biography", language:"English", year:2018, copies:3, cost:699},
  {id:33, title:"The Diary of a Young Girl", author:"Anne Frank", genre:"Biography", language:"English", year:1947, copies:3, cost:350},
  {id:34, title:"A Brief History of Time", author:"Stephen Hawking", genre:"Academic/Reference", language:"English", year:1988, copies:1, cost:599},
  {id:35, title:"Introduction to Algorithms", author:"Thomas H. Cormen et al.", genre:"Academic/Reference", language:"English", year:1990, copies:4, cost:2500},
  {id:36, title:"The Very Hungry Caterpillar", author:"Eric Carle", genre:"Children", language:"English", year:1969, copies:1, cost:350},
  {id:37, title:"Matilda", author:"Roald Dahl", genre:"Children", language:"English", year:1988, copies:3, cost:399},
  {id:38, title:"The Catcher in the Rye", author:"J. D. Salinger", genre:"Fiction", language:"English", year:1951, copies:2, cost:399},
  {id:39, title:"The Girl with the Dragon Tattoo", author:"Stieg Larsson", genre:"Mystery/Thriller", language:"English", year:2005, copies:4, cost:550},
  {id:40, title:"Neuromancer", author:"William Gibson", genre:"Science Fiction", language:"English", year:1984, copies:1, cost:499},
  {id:41, title:"I, Robot", author:"Isaac Asimov", genre:"Science Fiction", language:"English", year:1950, copies:3, cost:399},
  {id:42, title:"The Name of the Wind", author:"Patrick Rothfuss", genre:"Fantasy", language:"English", year:2007, copies:5, cost:699},
  {id:43, title:"Eragon", author:"Christopher Paolini", genre:"Fantasy", language:"English", year:2002, copies:4, cost:499},
  {id:44, title:"The Way of Kings", author:"Brandon Sanderson", genre:"Fantasy", language:"English", year:2010, copies:1, cost:899},
  {id:45, title:"Eat That Frog!", author:"Brian Tracy", genre:"Self-Help", language:"English", year:2001, copies:4, cost:399},
  {id:46, title:"Einstein: His Life and Universe", author:"Walter Isaacson", genre:"Biography", language:"English", year:2007, copies:3, cost:799},
  {id:47, title:"Computer Networks", author:"Andrew S. Tanenbaum", genre:"Academic/Reference", language:"English", year:1981, copies:1, cost:900},
  {id:48, title:"Operating System Concepts", author:"Abraham Silberschatz et al.", genre:"Academic/Reference", language:"English", year:1982, copies:3, cost:1200},
  {id:49, title:"Goodnight Moon", author:"Margaret Wise Brown", genre:"Children", language:"English", year:1947, copies:1, cost:299},
  {id:50, title:"The Cat in the Hat", author:"Dr. Seuss", genre:"Children", language:"English", year:1957, copies:3, cost:299},
  {id:51, title:"Pride and Prejudice", author:"Jane Austen", genre:"Romance", language:"English", year:1813, copies:1, cost:199},
  {id:52, title:"The Hobbit", author:"J.R.R. Tolkien", genre:"Fantasy", language:"English", year:1937, copies:1, cost:399},
  {id:53, title:"Sapiens: A Brief History of Humankind", author:"Yuval Noah Harari", genre:"History", language:"English", year:2011, copies:2, cost:599},
  {id:54, title:"Sherlock Holmes: A Study in Scarlet", author:"Arthur Conan Doyle", genre:"Mystery/Thriller", language:"English", year:1887, copies:2, cost:199},
  {id:55, title:"1984", author:"George Orwell", genre:"Fiction", language:"English", year:1949, copies:1, cost:250},
  {id:56, title:"Rich Dad Poor Dad", author:"Robert Kiyosaki", genre:"Self-Help", language:"English", year:1997, copies:4, cost:299},
  {id:57, title:"Clean Code", author:"Robert C. Martin", genre:"Academic/Reference", language:"English", year:2008, copies:4, cost:899},
  {id:58, title:"Alice's Adventures in Wonderland", author:"Lewis Carroll", genre:"Children", language:"English", year:1865, copies:3, cost:199},
  {id:59, title:"The Silent Patient", author:"Alex Michaelides", genre:"Mystery/Thriller", language:"English", year:2019, copies:5, cost:350},
  {id:60, title:"The Wright Brothers", author:"David McCullough", genre:"Biography", language:"English", year:2015, copies:3, cost:499},
  {id:61, title:"GATE 2026: Computer Science and Information Technology", author:"Made Easy Publications", genre:"GATE Preparation", language:"English", year:2025, copies:15, cost:650},
  {id:62, title:"GATE Guide: Computer Science and IT", author:"GATE Academy", genre:"GATE Preparation", language:"English", year:2025, copies:20, cost:599},
  {id:63, title:"GATE Previous Year Solved Papers: Computer Science", author:"Arihant Experts", genre:"GATE Preparation", language:"English", year:2025, copies:11, cost:450},
  {id:64, title:"GATE Computer Science: Data Structures and Algorithms", author:"R.K. Kanodia", genre:"GATE Preparation", language:"English", year:2024, copies:17, cost:499},
  {id:65, title:"GATE Computer Science: Theory of Computation", author:"Made Easy Publications", genre:"GATE Preparation", language:"English", year:2024, copies:11, cost:499},
  {id:66, title:"GATE Computer Science: Operating Systems and DBMS", author:"GATE Academy", genre:"GATE Preparation", language:"English", year:2024, copies:19, cost:550},
  {id:67, title:"GATE 2026: Electronics and Communication Engineering", author:"Made Easy Publications", genre:"GATE Preparation", language:"English", year:2025, copies:13, cost:699},
  {id:68, title:"GATE Guide: Electronics and Communication", author:"GATE Academy", genre:"GATE Preparation", language:"English", year:2025, copies:17, cost:599},
  {id:69, title:"GATE ECE: Previous Year Solved Papers", author:"Arihant Experts", genre:"GATE Preparation", language:"English", year:2025, copies:14, cost:450},
  {id:70, title:"GATE ECE: Analog and Digital Circuits", author:"R.K. Kanodia", genre:"GATE Preparation", language:"English", year:2024, copies:19, cost:499},
  {id:71, title:"GATE 2026: Electrical Engineering", author:"Made Easy Publications", genre:"GATE Preparation", language:"English", year:2025, copies:19, cost:699},
  {id:72, title:"GATE Guide: Electrical Engineering", author:"GATE Academy", genre:"GATE Preparation", language:"English", year:2025, copies:11, cost:599},
  {id:73, title:"GATE EE: Previous Year Solved Papers", author:"Arihant Experts", genre:"GATE Preparation", language:"English", year:2025, copies:18, cost:450},
  {id:74, title:"GATE Electrical Engineering: Power Systems", author:"R.K. Kanodia", genre:"GATE Preparation", language:"English", year:2024, copies:13, cost:499},
  {id:75, title:"GATE 2026: Mechanical Engineering", author:"Made Easy Publications", genre:"GATE Preparation", language:"English", year:2025, copies:15, cost:699},
  {id:76, title:"GATE Guide: Mechanical Engineering", author:"GATE Academy", genre:"GATE Preparation", language:"English", year:2025, copies:15, cost:599},
  {id:77, title:"GATE ME: Previous Year Solved Papers", author:"Arihant Experts", genre:"GATE Preparation", language:"English", year:2025, copies:13, cost:450},
  {id:78, title:"GATE Mechanical Engineering: Theory of Machines", author:"R.K. Kanodia", genre:"GATE Preparation", language:"English", year:2024, copies:20, cost:499},
  {id:79, title:"GATE 2026: Civil Engineering", author:"Made Easy Publications", genre:"GATE Preparation", language:"English", year:2025, copies:14, cost:699},
  {id:80, title:"GATE Guide: Civil Engineering", author:"GATE Academy", genre:"GATE Preparation", language:"English", year:2025, copies:13, cost:599},
  {id:81, title:"GATE CE: Previous Year Solved Papers", author:"Arihant Experts", genre:"GATE Preparation", language:"English", year:2025, copies:18, cost:450},
  {id:82, title:"GATE Civil Engineering: Structural Analysis", author:"R.K. Kanodia", genre:"GATE Preparation", language:"English", year:2024, copies:20, cost:499},
  {id:83, title:"GATE 2026: Instrumentation Engineering", author:"Nodia & Company", genre:"GATE Preparation", language:"English", year:2025, copies:17, cost:599},
  {id:84, title:"GATE Instrumentation: Previous Year Solved Papers", author:"Arihant Experts", genre:"GATE Preparation", language:"English", year:2025, copies:16, cost:450},
  {id:85, title:"GATE 2026: Chemical Engineering", author:"Made Easy Publications", genre:"GATE Preparation", language:"English", year:2025, copies:14, cost:650},
  {id:86, title:"GATE Chemical Engineering: Previous Year Papers", author:"GATE Academy", genre:"GATE Preparation", language:"English", year:2025, copies:19, cost:450},
  {id:87, title:"GATE Engineering Mathematics", author:"R.K. Kanodia", genre:"GATE Preparation", language:"English", year:2024, copies:17, cost:499},
  {id:88, title:"GATE Engineering Mathematics: Made Easy", author:"Made Easy Publications", genre:"GATE Preparation", language:"English", year:2024, copies:14, cost:499},
  {id:89, title:"GATE General Aptitude", author:"Arihant Experts", genre:"GATE Preparation", language:"English", year:2024, copies:14, cost:299},
  {id:90, title:"GATE General Aptitude and Verbal Ability", author:"Made Easy Publications", genre:"GATE Preparation", language:"English", year:2024, copies:15, cost:299},
  {id:91, title:"GATE Data Structures and Algorithms", author:"GATE Academy", genre:"GATE Preparation", language:"English", year:2024, copies:12, cost:499},
  {id:92, title:"GATE Digital Logic Design", author:"R.K. Kanodia", genre:"GATE Preparation", language:"English", year:2024, copies:15, cost:450},
  {id:93, title:"GATE Computer Networks", author:"Made Easy Publications", genre:"GATE Preparation", language:"English", year:2024, copies:14, cost:450},
  {id:94, title:"GATE Compiler Design", author:"GATE Academy", genre:"GATE Preparation", language:"English", year:2024, copies:14, cost:450},
  {id:95, title:"GATE Computer Organization and Architecture", author:"R.K. Kanodia", genre:"GATE Preparation", language:"English", year:2024, copies:18, cost:450},
  {id:96, title:"GATE Signals and Systems", author:"Made Easy Publications", genre:"GATE Preparation", language:"English", year:2024, copies:19, cost:450},
  {id:97, title:"GATE Control Systems", author:"GATE Academy", genre:"GATE Preparation", language:"English", year:2024, copies:12, cost:450},
  {id:98, title:"GATE Strength of Materials", author:"R.K. Kanodia", genre:"GATE Preparation", language:"English", year:2024, copies:15, cost:450},
  {id:99, title:"GATE Fluid Mechanics", author:"Made Easy Publications", genre:"GATE Preparation", language:"English", year:2024, copies:13, cost:450},
  {id:100, title:"GATE Thermodynamics", author:"GATE Academy", genre:"GATE Preparation", language:"English", year:2024, copies:11, cost:450},
  {id:101, title:"GATE Heat Transfer", author:"R.K. Kanodia", genre:"GATE Preparation", language:"English", year:2024, copies:11, cost:450},
  {id:102, title:"GATE Machine Design", author:"Made Easy Publications", genre:"GATE Preparation", language:"English", year:2024, copies:12, cost:450},
  {id:103, title:"GATE Environmental Engineering", author:"Arihant Experts", genre:"GATE Preparation", language:"English", year:2024, copies:15, cost:450},
  {id:104, title:"GATE Geotechnical Engineering", author:"GATE Academy", genre:"GATE Preparation", language:"English", year:2024, copies:10, cost:450},
  {id:105, title:"GATE Power Electronics", author:"R.K. Kanodia", genre:"GATE Preparation", language:"English", year:2024, copies:19, cost:450},
  {id:106, title:"GATE Mock Test Series: Computer Science", author:"Made Easy Publications", genre:"GATE Preparation", language:"English", year:2025, copies:20, cost:399},
  {id:107, title:"Engineering Mechanics", author:"R.S. Khurmi", genre:"Engineering", language:"English", year:2010, copies:18, cost:450},
  {id:108, title:"Strength of Materials", author:"R.K. Bansal", genre:"Engineering", language:"English", year:2010, copies:18, cost:499},
  {id:109, title:"Fluid Mechanics and Hydraulic Machines", author:"R.K. Bansal", genre:"Engineering", language:"English", year:2010, copies:17, cost:550},
  {id:110, title:"Thermodynamics: An Engineering Approach", author:"Yunus A. Cengel", genre:"Engineering", language:"English", year:2014, copies:17, cost:899},
  {id:111, title:"Heat and Mass Transfer", author:"R.K. Rajput", genre:"Engineering", language:"English", year:2012, copies:12, cost:550},
  {id:112, title:"Theory of Machines", author:"R.S. Khurmi", genre:"Engineering", language:"English", year:2010, copies:11, cost:499},
  {id:113, title:"Machine Design", author:"V.B. Bhandari", genre:"Engineering", language:"English", year:2010, copies:11, cost:599},
  {id:114, title:"Electrical Machines", author:"P.S. Bimbhra", genre:"Engineering", language:"English", year:2011, copies:18, cost:599},
  {id:115, title:"Power System Analysis", author:"Hadi Saadat", genre:"Engineering", language:"English", year:2010, copies:19, cost:799},
  {id:116, title:"Control Systems Engineering", author:"Norman S. Nise", genre:"Engineering", language:"English", year:2015, copies:16, cost:899},
  {id:117, title:"Digital Signal Processing", author:"John G. Proakis", genre:"Engineering", language:"English", year:2013, copies:19, cost:899},
  {id:118, title:"Electronic Devices and Circuit Theory", author:"Robert Boylestad", genre:"Engineering", language:"English", year:2012, copies:12, cost:799},
  {id:119, title:"Microelectronic Circuits", author:"Adel S. Sedra", genre:"Engineering", language:"English", year:2014, copies:14, cost:999},
  {id:120, title:"Signals and Systems", author:"Alan V. Oppenheim", genre:"Engineering", language:"English", year:1996, copies:18, cost:799},
  {id:121, title:"Digital Logic and Computer Design", author:"M. Morris Mano", genre:"Engineering", language:"English", year:1979, copies:15, cost:599},
  {id:122, title:"Concrete Technology", author:"M.S. Shetty", genre:"Engineering", language:"English", year:2005, copies:11, cost:499},
  {id:123, title:"Surveying", author:"B.C. Punmia", genre:"Engineering", language:"English", year:2005, copies:20, cost:550},
  {id:124, title:"Structural Analysis", author:"R.C. Hibbeler", genre:"Engineering", language:"English", year:2011, copies:13, cost:899},
  {id:125, title:"Geotechnical Engineering", author:"Braja M. Das", genre:"Engineering", language:"English", year:2010, copies:11, cost:799},
  {id:126, title:"Environmental Engineering", author:"Howard S. Peavy", genre:"Engineering", language:"English", year:1985, copies:19, cost:599},
  {id:127, title:"Chemical Reaction Engineering", author:"Octave Levenspiel", genre:"Engineering", language:"English", year:1999, copies:20, cost:799},
  {id:128, title:"Mass Transfer Operations", author:"Robert E. Treybal", genre:"Engineering", language:"English", year:1980, copies:17, cost:799},
  {id:129, title:"Process Heat Transfer", author:"Donald Q. Kern", genre:"Engineering", language:"English", year:1950, copies:20, cost:799},
  {id:130, title:"Instrumentation Devices and Systems", author:"C.S. Rangan", genre:"Engineering", language:"English", year:1992, copies:19, cost:499},
  {id:131, title:"Industrial Instrumentation", author:"Alan S. Morris", genre:"Engineering", language:"English", year:2001, copies:14, cost:699},
  {id:132, title:"Basic Electrical Engineering", author:"V.K. Mehta", genre:"Engineering", language:"English", year:2005, copies:16, cost:399},
  {id:133, title:"Engineering Thermodynamics", author:"P.K. Nag", genre:"Engineering", language:"English", year:2005, copies:15, cost:599},
  {id:134, title:"Automobile Engineering", author:"Kirpal Singh", genre:"Engineering", language:"English", year:2005, copies:16, cost:550},
  {id:135, title:"Refrigeration and Air Conditioning", author:"C.P. Arora", genre:"Engineering", language:"English", year:2000, copies:12, cost:599},
  {id:136, title:"Production Technology", author:"R.K. Jain", genre:"Engineering", language:"English", year:2005, copies:12, cost:499},
  {id:137, title:"Engineering Metallurgy", author:"R.A. Higgins", genre:"Engineering", language:"English", year:1993, copies:17, cost:599},
  {id:138, title:"Kinematics of Machines", author:"S.S. Rattan", genre:"Engineering", language:"English", year:2009, copies:12, cost:499},
  {id:139, title:"Mechanical Vibrations", author:"Singiresu S. Rao", genre:"Engineering", language:"English", year:2010, copies:15, cost:799},
  {id:140, title:"Power Plant Engineering", author:"P.K. Nag", genre:"Engineering", language:"English", year:2008, copies:11, cost:599},
  {id:141, title:"Renewable Energy Technologies", author:"S.N. Sapali", genre:"Engineering", language:"English", year:2013, copies:20, cost:499},
  {id:142, title:"Water Resources Engineering", author:"Larry W. Mays", genre:"Engineering", language:"English", year:2010, copies:17, cost:799},
  {id:143, title:"Transportation Engineering", author:"S.K. Khanna", genre:"Engineering", language:"English", year:2000, copies:13, cost:499},
  {id:144, title:"Foundation Engineering", author:"P.C. Varghese", genre:"Engineering", language:"English", year:2005, copies:20, cost:550},
  {id:145, title:"Building Materials and Construction", author:"S.K. Duggal", genre:"Engineering", language:"English", year:2008, copies:12, cost:499},
  {id:146, title:"Engineering Drawing", author:"N.D. Bhatt", genre:"Engineering", language:"English", year:1949, copies:17, cost:399},
  {id:147, title:"Introduction to Linear Algebra", author:"Gilbert Strang", genre:"Engineering", language:"English", year:2016, copies:17, cost:899},
  {id:148, title:"The C Programming Language", author:"Brian W. Kernighan & Dennis M. Ritchie", genre:"Coding/Programming", language:"English", year:1978, copies:15, cost:499},
  {id:149, title:"Let Us C", author:"Yashavant Kanetkar", genre:"Coding/Programming", language:"English", year:1996, copies:16, cost:399},
  {id:150, title:"Let Us C++", author:"Yashavant Kanetkar", genre:"Coding/Programming", language:"English", year:2003, copies:13, cost:399},
  {id:151, title:"Programming in ANSI C", author:"E. Balagurusamy", genre:"Coding/Programming", language:"English", year:1988, copies:10, cost:399},
  {id:152, title:"Object-Oriented Programming with C++", author:"E. Balagurusamy", genre:"Coding/Programming", language:"English", year:1997, copies:16, cost:450},
  {id:153, title:"Java: The Complete Reference", author:"Herbert Schildt", genre:"Coding/Programming", language:"English", year:1996, copies:15, cost:799},
  {id:154, title:"Head First Java", author:"Kathy Sierra & Bert Bates", genre:"Coding/Programming", language:"English", year:2003, copies:11, cost:699},
  {id:155, title:"Effective Java", author:"Joshua Bloch", genre:"Coding/Programming", language:"English", year:2001, copies:19, cost:699},
  {id:156, title:"C++: The Complete Reference", author:"Herbert Schildt", genre:"Coding/Programming", language:"English", year:1995, copies:16, cost:799},
  {id:157, title:"Python Crash Course", author:"Eric Matthes", genre:"Coding/Programming", language:"English", year:2015, copies:13, cost:699},
  {id:158, title:"Learning Python", author:"Mark Lutz", genre:"Coding/Programming", language:"English", year:2009, copies:10, cost:899},
  {id:159, title:"Fluent Python", author:"Luciano Ramalho", genre:"Coding/Programming", language:"English", year:2015, copies:20, cost:899},
  {id:160, title:"Automate the Boring Stuff with Python", author:"Al Sweigart", genre:"Coding/Programming", language:"English", year:2015, copies:19, cost:599},
  {id:161, title:"Eloquent JavaScript", author:"Marijn Haverbeke", genre:"Coding/Programming", language:"English", year:2011, copies:15, cost:599},
  {id:162, title:"JavaScript: The Good Parts", author:"Douglas Crockford", genre:"Coding/Programming", language:"English", year:2008, copies:10, cost:499},
  {id:163, title:"You Don't Know JS", author:"Kyle Simpson", genre:"Coding/Programming", language:"English", year:2014, copies:13, cost:499},
  {id:164, title:"Cracking the Coding Interview", author:"Gayle Laakmann McDowell", genre:"Coding/Programming", language:"English", year:2008, copies:16, cost:699},
  {id:165, title:"Design Patterns: Elements of Reusable Object-Oriented Software", author:"Erich Gamma et al.", genre:"Coding/Programming", language:"English", year:1994, copies:12, cost:899},
  {id:166, title:"The Pragmatic Programmer", author:"Andrew Hunt & David Thomas", genre:"Coding/Programming", language:"English", year:1999, copies:10, cost:699},
  {id:167, title:"Structure and Interpretation of Computer Programs", author:"Harold Abelson & Gerald Jay Sussman", genre:"Coding/Programming", language:"English", year:1985, copies:18, cost:799},
  {id:168, title:"Grokking Algorithms", author:"Aditya Bhargava", genre:"Coding/Programming", language:"English", year:2016, copies:20, cost:599},
  {id:169, title:"The Rust Programming Language", author:"Steve Klabnik & Carol Nichols", genre:"Coding/Programming", language:"English", year:2018, copies:15, cost:699},
  {id:170, title:"Data Structures Using C", author:"Reema Thareja", genre:"Coding/Programming", language:"English", year:2011, copies:14, cost:450},
  {id:171, title:"Database System Concepts", author:"Silberschatz, Korth & Sudarshan", genre:"Coding/Programming", language:"English", year:1997, copies:18, cost:899},
  {id:172, title:"Computer Networking: A Top-Down Approach", author:"James Kurose & Keith Ross", genre:"Coding/Programming", language:"English", year:2000, copies:10, cost:899},
  {id:173, title:"Artificial Intelligence: A Modern Approach", author:"Stuart Russell & Peter Norvig", genre:"Coding/Programming", language:"English", year:1995, copies:20, cost:999},
  {id:174, title:"Machine Learning", author:"Tom M. Mitchell", genre:"Coding/Programming", language:"English", year:1997, copies:19, cost:799},
  {id:175, title:"Hands-On Machine Learning", author:"Aurelien Geron", genre:"Coding/Programming", language:"English", year:2017, copies:10, cost:999},
  {id:176, title:"Deep Learning", author:"Ian Goodfellow, Yoshua Bengio & Aaron Courville", genre:"Coding/Programming", language:"English", year:2016, copies:19, cost:999},
  {id:177, title:"The Web Application Hacker's Handbook", author:"Dafydd Stuttard & Marcus Pinto", genre:"Coding/Programming", language:"English", year:2007, copies:18, cost:899},
  {id:178, title:"Computer Organization and Design", author:"David A. Patterson & John L. Hennessy", genre:"Coding/Programming", language:"English", year:1994, copies:10, cost:999},
  {id:179, title:"Compilers: Principles, Techniques, and Tools", author:"Alfred V. Aho et al.", genre:"Coding/Programming", language:"English", year:1986, copies:16, cost:999},
  {id:180, title:"Introduction to the Theory of Computation", author:"Michael Sipser", genre:"Coding/Programming", language:"English", year:1996, copies:20, cost:799},
  {id:181, title:"Discrete Mathematics and Its Applications", author:"Kenneth H. Rosen", genre:"Coding/Programming", language:"English", year:1988, copies:14, cost:899},
  {id:182, title:"Head First Design Patterns", author:"Eric Freeman & Elisabeth Robson", genre:"Coding/Programming", language:"English", year:2004, copies:14, cost:699},
  {id:183, title:"Refactoring", author:"Martin Fowler", genre:"Coding/Programming", language:"English", year:1999, copies:17, cost:799},
  {id:184, title:"Data Structures and Algorithms in Java", author:"Robert Lafore", genre:"Coding/Programming", language:"English", year:1998, copies:15, cost:699},
  {id:185, title:"HTML and CSS: Design and Build Websites", author:"Jon Duckett", genre:"Coding/Programming", language:"English", year:2011, copies:18, cost:599},
  {id:186, title:"Learning React", author:"Alex Banks & Eve Porcello", genre:"Coding/Programming", language:"English", year:2017, copies:16, cost:699},
  {id:187, title:"Node.js Design Patterns", author:"Mario Casciaro", genre:"Coding/Programming", language:"English", year:2014, copies:19, cost:699},
  {id:188, title:"Algorithms", author:"Robert Sedgewick & Kevin Wayne", genre:"Coding/Programming", language:"English", year:2011, copies:12, cost:999},
  {id:189, title:"The Little Schemer", author:"Daniel P. Friedman & Matthias Felleisen", genre:"Coding/Programming", language:"English", year:1974, copies:19, cost:599},
  {id:190, title:"A History of India", author:"Romila Thapar", genre:"History", language:"English", year:1966, copies:18, cost:499},
  {id:191, title:"India After Gandhi", author:"Ramachandra Guha", genre:"History", language:"English", year:2007, copies:10, cost:699},
  {id:192, title:"The Discovery of India", author:"Jawaharlal Nehru", genre:"History", language:"English", year:1946, copies:10, cost:499},
  {id:193, title:"Guns, Germs, and Steel", author:"Jared Diamond", genre:"History", language:"English", year:1997, copies:18, cost:599},
  {id:194, title:"A People's History of the United States", author:"Howard Zinn", genre:"History", language:"English", year:1980, copies:17, cost:699},
  {id:195, title:"The Story of Civilization", author:"Will Durant", genre:"History", language:"English", year:1935, copies:16, cost:999},
  {id:196, title:"The Wonder That Was India", author:"A.L. Basham", genre:"History", language:"English", year:1954, copies:11, cost:599},
  {id:197, title:"The Silk Roads", author:"Peter Frankopan", genre:"History", language:"English", year:2015, copies:16, cost:699},
  {id:198, title:"SPQR: A History of Ancient Rome", author:"Mary Beard", genre:"History", language:"English", year:2015, copies:18, cost:699},
  {id:199, title:"The Wars of the Roses", author:"Alison Weir", genre:"History", language:"English", year:1995, copies:14, cost:599},
  {id:200, title:"Freedom at Midnight", author:"Larry Collins & Dominique Lapierre", genre:"History", language:"English", year:1975, copies:11, cost:599},
  {id:201, title:"The Anarchy", author:"William Dalrymple", genre:"History", language:"English", year:2019, copies:11, cost:699},
  {id:202, title:"A Brief History of Everyone Who Ever Lived", author:"Adam Rutherford", genre:"History", language:"English", year:2016, copies:20, cost:599},
  {id:203, title:"ఆంధ్రుల చరిత్ర", author:"కేతవరపు వెంకటరమణయ్య", genre:"History", language:"Telugu", year:1950, copies:18, cost:350},
  {id:204, title:"కాకతీయుల చరిత్ర", author:"బి.వి. కృష్ణారావు", genre:"History", language:"Telugu", year:1955, copies:10, cost:350},
  {id:205, title:"విజయనగర సామ్రాజ్యం", author:"నేలటూరి వెంకటరమణయ్య", genre:"History", language:"Telugu", year:1935, copies:11, cost:350},
  {id:206, title:"తెలుగు వారి చరిత్ర", author:"సురవరం ప్రతాపరెడ్డి", genre:"History", language:"Telugu", year:1950, copies:19, cost:350},
  {id:207, title:"भारत का इतिहास", author:"आर.सी. मजूमदार", genre:"History", language:"Hindi", year:1960, copies:20, cost:350},
  {id:208, title:"स्वतंत्रता संग्राम का इतिहास", author:"बिपिन चंद्र", genre:"History", language:"Hindi", year:1988, copies:15, cost:399},
  {id:209, title:"मुग़ल साम्राज्य का इतिहास", author:"सतीश चंद्र", genre:"History", language:"Hindi", year:1990, copies:20, cost:399},
  {id:210, title:"प्राचीन भारत का इतिहास", author:"उपिंदर सिंह", genre:"History", language:"Hindi", year:2008, copies:12, cost:450},
  {id:211, title:"వేయిపడగలు", author:"విశ్వనాథ సత్యనారాయణ", genre:"Regional Literature", language:"Telugu", year:1934, copies:13, cost:299},
  {id:212, title:"మాలపల్లి", author:"ఉన్నవ లక్ష్మీనారాయణ", genre:"Regional Literature", language:"Telugu", year:1922, copies:13, cost:299},
  {id:213, title:"కన్యాశుల్కం", author:"గురజాడ అప్పారావు", genre:"Regional Literature", language:"Telugu", year:1892, copies:12, cost:299},
  {id:214, title:"బారిష్టర్ పార్వతీశం", author:"మొక్కపాటి నరసింహశాస్త్రి", genre:"Regional Literature", language:"Telugu", year:1924, copies:11, cost:299},
  {id:215, title:"చివరకు మిగిలేది", author:"బుచ్చిబాబు", genre:"Regional Literature", language:"Telugu", year:1946, copies:14, cost:299},
  {id:216, title:"అమరావతి కథలు", author:"సత్యం శంకరమంచి", genre:"Regional Literature", language:"Telugu", year:1978, copies:15, cost:299},
  {id:217, title:"మహాప్రస్థానం", author:"శ్రీశ్రీ", genre:"Regional Literature", language:"Telugu", year:1950, copies:13, cost:250},
  {id:218, title:"అసమర్థుని జీవయాత్ర", author:"గోపిచంద్", genre:"Regional Literature", language:"Telugu", year:1947, copies:18, cost:299},
  {id:219, title:"రామాయణ కల్పవృక్షం", author:"విశ్వనాథ సత్యనారాయణ", genre:"Regional Literature", language:"Telugu", year:1958, copies:15, cost:399},
  {id:220, title:"మైదానం", author:"చలం", genre:"Regional Literature", language:"Telugu", year:1927, copies:12, cost:250},
  {id:221, title:"మనుచరిత్ర", author:"అల్లసాని పెద్దన", genre:"Regional Literature", language:"Telugu", year:1519, copies:16, cost:299},
  {id:222, title:"ఆముక్తమాల్యద", author:"శ్రీకృష్ణదేవరాయలు", genre:"Regional Literature", language:"Telugu", year:1520, copies:14, cost:350},
  {id:223, title:"వసుచరిత్ర", author:"భట్టుమూర్తి", genre:"Regional Literature", language:"Telugu", year:1550, copies:13, cost:299},
  {id:224, title:"పారిజాతాపహరణం", author:"నంది తిమ్మన", genre:"Regional Literature", language:"Telugu", year:1530, copies:15, cost:299},
  {id:225, title:"గబ్బిలం", author:"గుర్రం జాషువా", genre:"Regional Literature", language:"Telugu", year:1941, copies:19, cost:250},
  {id:226, title:"పంచతంత్ర కథలు", author:"విష్ణుశర్మ (తెలుగు అనువాదం)", genre:"Regional Literature", language:"Telugu", year:2010, copies:10, cost:199},
  {id:227, title:"गोदान", author:"मुंशी प्रेमचंद", genre:"Regional Literature", language:"Hindi", year:1936, copies:18, cost:250},
  {id:228, title:"गबन", author:"मुंशी प्रेमचंद", genre:"Regional Literature", language:"Hindi", year:1931, copies:12, cost:250},
  {id:229, title:"निर्मला", author:"मुंशी प्रेमचंद", genre:"Regional Literature", language:"Hindi", year:1925, copies:19, cost:250},
  {id:230, title:"रंगभूमि", author:"मुंशी प्रेमचंद", genre:"Regional Literature", language:"Hindi", year:1925, copies:19, cost:299},
  {id:231, title:"चंद्रकांता", author:"देवकीनंदन खत्री", genre:"Regional Literature", language:"Hindi", year:1888, copies:19, cost:299},
  {id:232, title:"राग दरबारी", author:"श्रीलाल शुक्ल", genre:"Regional Literature", language:"Hindi", year:1968, copies:10, cost:350},
  {id:233, title:"मधुशाला", author:"हरिवंश राय बच्चन", genre:"Regional Literature", language:"Hindi", year:1935, copies:13, cost:250},
  {id:234, title:"कामायनी", author:"जयशंकर प्रसाद", genre:"Regional Literature", language:"Hindi", year:1936, copies:12, cost:299},
  {id:235, title:"तमस", author:"भीष्म साहनी", genre:"Regional Literature", language:"Hindi", year:1974, copies:10, cost:350},
  {id:236, title:"आधा गांव", author:"राही मासूम रज़ा", genre:"Regional Literature", language:"Hindi", year:1966, copies:13, cost:299},
  {id:237, title:"मैला आंचल", author:"फणीश्वर नाथ रेणु", genre:"Regional Literature", language:"Hindi", year:1954, copies:17, cost:299},
  {id:238, title:"गुनाहों का देवता", author:"धर्मवीर भारती", genre:"Regional Literature", language:"Hindi", year:1949, copies:14, cost:299},
  {id:239, title:"यामा", author:"महादेवी वर्मा", genre:"Regional Literature", language:"Hindi", year:1940, copies:14, cost:250},
  {id:240, title:"कफ़न", author:"मुंशी प्रेमचंद", genre:"Regional Literature", language:"Hindi", year:1936, copies:18, cost:199},
  {id:241, title:"सूरदास की काव्य रचनाएँ", author:"सूरदास", genre:"Regional Literature", language:"Hindi", year:1550, copies:14, cost:250},
  {id:242, title:"रामचरितमानस", author:"तुलसीदास", genre:"Regional Literature", language:"Hindi", year:1574, copies:10, cost:350},
  {id:243, title:"कबीर के दोहे", author:"कबीर दास", genre:"Regional Literature", language:"Hindi", year:1500, copies:18, cost:199},
  {id:244, title:"मीराबाई के पद", author:"मीराबाई", genre:"Regional Literature", language:"Hindi", year:1550, copies:16, cost:199},
  {id:245, title:"झूठा सच", author:"यशपाल", genre:"Regional Literature", language:"Hindi", year:1958, copies:16, cost:350},
  {id:246, title:"अकबर बीरबल की कहानियाँ", author:"जनश्रुति", genre:"Regional Literature", language:"Hindi", year:2000, copies:11, cost:150},
  {id:247, title:"பொன்னியின் செல்வன்", author:"கல்கி கிருஷ்ணமூர்த்தி", genre:"Regional Literature", language:"Tamil", year:1955, copies:12, cost:399},
  {id:248, title:"சிவகாமியின் சபதம்", author:"கல்கி கிருஷ்ணமூர்த்தி", genre:"Regional Literature", language:"Tamil", year:1944, copies:14, cost:399},
  {id:249, title:"பார்த்திபன் கனவு", author:"கல்கி கிருஷ்ணமூர்த்தி", genre:"Regional Literature", language:"Tamil", year:1941, copies:14, cost:350},
  {id:250, title:"திருக்குறள்", author:"திருவள்ளுவர்", genre:"Regional Literature", language:"Tamil", year:-30, copies:19, cost:250},
  {id:251, title:"சிலப்பதிகாரம்", author:"இளங்கோ அடிகள்", genre:"Regional Literature", language:"Tamil", year:200, copies:10, cost:299},
  {id:252, title:"மணிமேகலை", author:"சீத்தலைச் சாத்தனார்", genre:"Regional Literature", language:"Tamil", year:250, copies:18, cost:299},
  {id:253, title:"கம்ப ராமாயணம்", author:"கம்பர்", genre:"Regional Literature", language:"Tamil", year:1100, copies:18, cost:350},
  {id:254, title:"குயில் பாட்டு", author:"சுப்ரமணிய பாரதி", genre:"Regional Literature", language:"Tamil", year:1912, copies:18, cost:199},
  {id:255, title:"ಮಲೆಗಳಲ್ಲಿ ಮದುಮಗಳು", author:"ಕುವೆಂಪು", genre:"Regional Literature", language:"Kannada", year:1967, copies:19, cost:350},
  {id:256, title:"ಕಾನೂರು ಹೆಗ್ಗಡತಿ", author:"ಕುವೆಂಪು", genre:"Regional Literature", language:"Kannada", year:1936, copies:16, cost:350},
  {id:257, title:"ಚೋಮನ ದುಡಿ", author:"ಕೆ. ಶಿವರಾಮ ಕಾರಂತ", genre:"Regional Literature", language:"Kannada", year:1933, copies:11, cost:299},
  {id:258, title:"ಮೂಕಜ್ಜಿಯ ಕನಸುಗಳು", author:"ಕೆ. ಶಿವರಾಮ ಕಾರಂತ", genre:"Regional Literature", language:"Kannada", year:1968, copies:20, cost:299},
  {id:259, title:"ಗ್ರಾಮಾಯಣ", author:"ಎಸ್.ಎಲ್. ಭೈರಪ್ಪ", genre:"Regional Literature", language:"Kannada", year:1976, copies:15, cost:299},
  {id:260, title:"ಪರ್ವ", author:"ಎಸ್.ಎಲ್. ಭೈರಪ್ಪ", genre:"Regional Literature", language:"Kannada", year:1979, copies:15, cost:399},
  {id:261, title:"श्यामची आई", author:"साने गुरुजी", genre:"Regional Literature", language:"Marathi", year:1935, copies:16, cost:250},
  {id:262, title:"ययाति", author:"वि. स. खांडेकर", genre:"Regional Literature", language:"Marathi", year:1959, copies:10, cost:350},
  {id:263, title:"मृत्युंजय", author:"शिवाजी सावंत", genre:"Regional Literature", language:"Marathi", year:1967, copies:12, cost:399},
  {id:264, title:"स्वामी", author:"रणजीत देसाई", genre:"Regional Literature", language:"Marathi", year:1962, copies:10, cost:350},
  {id:265, title:"कोसला", author:"भालचंद्र नेमाडे", genre:"Regional Literature", language:"Marathi", year:1963, copies:16, cost:299},
  {id:266, title:"बटाट्याची चाळ", author:"पु. ल. देशपांडे", genre:"Regional Literature", language:"Marathi", year:1958, copies:19, cost:299},
  {id:267, title:"পথের পাঁচালী", author:"বিভূতিভূষণ বন্দ্যোপাধ্যায়", genre:"Regional Literature", language:"Bengali", year:1929, copies:19, cost:299},
  {id:268, title:"দেবদাস", author:"শরৎচন্দ্র চট্টোপাধ্যায়", genre:"Regional Literature", language:"Bengali", year:1917, copies:16, cost:250},
  {id:269, title:"গোরা", author:"রবীন্দ্রনাথ ঠাকুর", genre:"Regional Literature", language:"Bengali", year:1910, copies:17, cost:350},
  {id:270, title:"গীতাঞ্জলি", author:"রবীন্দ্রনাথ ঠাকুর", genre:"Regional Literature", language:"Bengali", year:1910, copies:13, cost:250},
  {id:271, title:"চোখের বালি", author:"রবীন্দ্রনাথ ঠাকুর", genre:"Regional Literature", language:"Bengali", year:1903, copies:15, cost:299},
  {id:272, title:"আরণ্যক", author:"বিভূতিভূষণ বন্দ্যোপাধ্যায়", genre:"Regional Literature", language:"Bengali", year:1939, copies:11, cost:299},
  {id:273, title:"পরিণীতা", author:"শরৎচন্দ্র চট্টোপাধ্যায়", genre:"Regional Literature", language:"Bengali", year:1914, copies:20, cost:250},
  {id:274, title:"ফেলুদা সমগ্র", author:"সত্যজিৎ রায়", genre:"Regional Literature", language:"Bengali", year:1965, copies:16, cost:399},
  {id:275, title:"मेघदूतम्", author:"कालिदास", genre:"Regional Literature", language:"Sanskrit", year:-50, copies:18, cost:299},
  {id:276, title:"अभिज्ञानशाकुन्तलम्", author:"कालिदास", genre:"Regional Literature", language:"Sanskrit", year:-50, copies:11, cost:299},
  {id:277, title:"रघुवंशम्", author:"कालिदास", genre:"Regional Literature", language:"Sanskrit", year:-50, copies:14, cost:299},
  {id:278, title:"पञ्चतन्त्रम्", author:"विष्णुशर्मा", genre:"Regional Literature", language:"Sanskrit", year:300, copies:19, cost:250},
  {id:279, title:"हितोपदेशः", author:"नारायण पंडित", genre:"Regional Literature", language:"Sanskrit", year:800, copies:13, cost:250},
  {id:280, title:"कुमारसंभवम्", author:"कालिदास", genre:"Regional Literature", language:"Sanskrit", year:-50, copies:14, cost:299},
  {id:281, title:"బాలల రామాయణం", author:"సేకరణ", genre:"Children", language:"Telugu", year:2015, copies:19, cost:199},
  {id:282, title:"చందమామ కథలు", author:"చందమామ సంపాదకవర్గం", genre:"Children", language:"Telugu", year:1990, copies:19, cost:150},
  {id:283, title:"తెనాలి రామకృష్ణ కథలు", author:"జానపద కథలు", genre:"Children", language:"Telugu", year:2010, copies:19, cost:150},
  {id:284, title:"అక్బర్ బీర్బల్ కథలు", author:"జానపద కథలు", genre:"Children", language:"Telugu", year:2010, copies:11, cost:150},
  {id:285, title:"బేతాళ కథలు", author:"సేకరణ", genre:"Children", language:"Telugu", year:2008, copies:11, cost:199},
  {id:286, title:"पंचतंत्र की कहानियाँ", author:"विष्णु शर्मा", genre:"Children", language:"Hindi", year:2010, copies:12, cost:150},
  {id:287, title:"तेनालीराम की कहानियाँ", author:"जनश्रुति", genre:"Children", language:"Hindi", year:2010, copies:12, cost:150},
  {id:288, title:"चंदामामा हिंदी कहानियाँ", author:"चंदामामा संपादक मंडल", genre:"Children", language:"Hindi", year:1990, copies:18, cost:150},
  {id:289, title:"बच्चों की रामायण", author:"गीता प्रेस संपादित", genre:"Children", language:"Hindi", year:2005, copies:10, cost:199},
  {id:290, title:"जातक कथाएँ", author:"बौद्ध साहित्य संकलन", genre:"Children", language:"Hindi", year:2008, copies:15, cost:150},
  {id:291, title:"The Jungle Book", author:"Rudyard Kipling", genre:"Children", language:"English", year:1894, copies:20, cost:299},
  {id:292, title:"Panchatantra: Fables", author:"Vishnu Sharma (English translation)", genre:"Children", language:"English", year:2006, copies:16, cost:250},
  {id:293, title:"Grimm's Fairy Tales", author:"Jacob and Wilhelm Grimm", genre:"Children", language:"English", year:1812, copies:13, cost:299},
  {id:294, title:"Aesop's Fables", author:"Aesop", genre:"Children", language:"English", year:-560, copies:12, cost:250},
  {id:295, title:"Tales from Shakespeare", author:"Charles and Mary Lamb", genre:"Children", language:"English", year:1807, copies:13, cost:299},
  {id:296, title:"The Rubaiyat of Omar Khayyam", author:"Omar Khayyam (trans. Edward FitzGerald)", genre:"Poetry", language:"English", year:1859, copies:11, cost:299},
  {id:297, title:"Leaves of Grass", author:"Walt Whitman", genre:"Poetry", language:"English", year:1855, copies:20, cost:350},
  {id:298, title:"The Waste Land", author:"T.S. Eliot", genre:"Poetry", language:"English", year:1922, copies:17, cost:299},
  {id:299, title:"Ghalib Ki Shayari", author:"Mirza Ghalib", genre:"Poetry", language:"Hindi", year:1850, copies:13, cost:250},
  {id:300, title:"Kaifi Aur Main", author:"Kaifi Azmi", genre:"Poetry", language:"Hindi", year:2000, copies:15, cost:250},
];

/* ======================= CUSTOM BOOKS (saved in this browser) ======================= */
const CUSTOM_BOOKS_KEY = 'smart_library_custom_books';

function loadCustomBooks(){
  try{
    const raw = localStorage.getItem(CUSTOM_BOOKS_KEY);
    return raw ? JSON.parse(raw) : [];
  }catch(e){
    console.warn('Could not read saved books:', e);
    return [];
  }
}

function saveCustomBooks(list){
  try{
    localStorage.setItem(CUSTOM_BOOKS_KEY, JSON.stringify(list));
    return true;
  }catch(e){
    console.warn('Could not save book — storage may be full or disabled:', e);
    return false;
  }
}

let customBooks = loadCustomBooks();
let books = baseBooks.concat(customBooks);

function refreshBooksList(){
  books = baseBooks.concat(customBooks);
}

/* ======================= MEMBERS (shared with members.html) ======================= */
const MEMBERS_KEY = 'smart_library_members';
const SEED_MEMBERS_FALLBACK = [
  {id: 1, name: "Ananya Reddy", email: "ananya.reddy@example.com", phone: "9876543210", type: "Premium", joinDate: "2024-03-12"},
  {id: 2, name: "Rahul Verma", email: "rahul.verma@example.com", phone: "9876543211", type: "Standard", joinDate: "2024-06-01"},
  {id: 3, name: "Sai Priya", email: "sai.priya@example.com", phone: "9876543212", type: "Student", joinDate: "2025-01-20"},
  {id: 4, name: "Karthik Rao", email: "karthik.rao@example.com", phone: "9876543213", type: "Standard", joinDate: "2025-05-15"},
];
function loadMembers(){
  try{
    const raw = localStorage.getItem(MEMBERS_KEY);
    if(raw) return JSON.parse(raw);
    localStorage.setItem(MEMBERS_KEY, JSON.stringify(SEED_MEMBERS_FALLBACK));
    return SEED_MEMBERS_FALLBACK.slice();
  }catch(e){
    return SEED_MEMBERS_FALLBACK.slice();
  }
}

/* ======================= CHECKOUTS (borrow / return ledger) ======================= */
const CHECKOUTS_KEY = 'smart_library_checkouts';
function loadCheckouts(){
  try{
    const raw = localStorage.getItem(CHECKOUTS_KEY);
    return raw ? JSON.parse(raw) : [];
  }catch(e){
    console.warn('Could not read checkouts:', e);
    return [];
  }
}
function saveCheckouts(list){
  try{
    localStorage.setItem(CHECKOUTS_KEY, JSON.stringify(list));
    return true;
  }catch(e){
    console.warn('Could not save checkout — storage may be full or disabled:', e);
    return false;
  }
}
let checkouts = loadCheckouts();

function copiesCurrentlyOut(bookId){
  return checkouts.filter(c => c.bookId === bookId && c.status === 'Borrowed').length;
}

function addDays(dateStr, days){
  const d = new Date(dateStr);
  d.setDate(d.getDate() + days);
  return d.toISOString().slice(0,10);
}

/* ======================= HEADER ======================= */
const TODAY = new Date('2026-07-31');
document.getElementById('asOfDate').textContent = TODAY.toLocaleDateString('en-US',{year:'numeric',month:'long',day:'numeric'});

function money(n){ return '₹' + n.toLocaleString('en-IN'); }

/* ======================= DERIVED STATS ======================= */
const statsRow = document.getElementById('statsRow');

function renderStats(){
  document.getElementById('bookCount').textContent = books.length;
  const totalCopies = books.reduce((s,b)=>s+b.copies,0);
  const totalValue = books.reduce((s,b)=>s+b.copies*b.cost,0);
  const genreSet = new Set(books.map(b=>b.genre));
  const languageSet = new Set(books.map(b=>b.language));
  const authorSet = new Set(books.map(b=>b.author));

  const statDefs = [
    {label:'Distinct titles', value: books.length, delta: genreSet.size+' genres represented'},
    {label:'Total copies owned', value: totalCopies.toLocaleString('en-IN'), delta: (totalCopies/books.length).toFixed(1)+' copies per title on average'},
    {label:'Collection value', value: money(totalValue), delta: authorSet.size+' distinct authors'},
    {label:'Languages in the collection', value: languageSet.size, delta: [...languageSet].sort().join(', ')},
  ];
  statsRow.innerHTML = statDefs.map(s => `
    <div class="stat-card">
      <div class="label">${s.label}</div>
      <div class="value">${s.value}</div>
      <div class="delta">${s.delta}</div>
    </div>
  `).join('');
}

/* ======================= GENRE + LANGUAGE FILTER OPTIONS ======================= */
// Computed as functions (not one-off consts) so filter dropdowns and the
// datalists in the "Add a book" form can be refreshed after a book is added.
const genreFilter = document.getElementById('genreFilter');
const languageFilter = document.getElementById('languageFilter');
const genreOptionsList = document.getElementById('genreOptions');
const languageOptionsList = document.getElementById('languageOptions');

function getGenreLabels(){
  const counts = {};
  books.forEach(b => { counts[b.genre] = (counts[b.genre]||0)+1; });
  return Object.keys(counts).sort((a,b)=>counts[b]-counts[a]);
}
function getLanguageLabels(){
  const counts = {};
  books.forEach(b => { counts[b.language] = (counts[b.language]||0)+1; });
  return Object.keys(counts).sort((a,b)=>counts[b]-counts[a]);
}

function populateFilters(){
  const currentGenre = genreFilter.value || 'all';
  const currentLang = languageFilter.value || 'all';

  genreFilter.innerHTML = '<option value="all">All genres</option>';
  getGenreLabels().slice().sort().forEach(g=>{
    const opt = document.createElement('option');
    opt.value = g; opt.textContent = g;
    genreFilter.appendChild(opt);
  });
  genreFilter.value = [...genreFilter.options].some(o=>o.value===currentGenre) ? currentGenre : 'all';

  languageFilter.innerHTML = '<option value="all">All languages</option>';
  getLanguageLabels().slice().sort().forEach(l=>{
    const opt = document.createElement('option');
    opt.value = l; opt.textContent = l;
    languageFilter.appendChild(opt);
  });
  languageFilter.value = [...languageFilter.options].some(o=>o.value===currentLang) ? currentLang : 'all';

  if(genreOptionsList){
    genreOptionsList.innerHTML = getGenreLabels().map(g=>`<option value="${g}">`).join('');
  }
  if(languageOptionsList){
    languageOptionsList.innerHTML = getLanguageLabels().map(l=>`<option value="${l}">`).join('');
  }
}

/* ======================= CATALOG GRID ======================= */
const catalogGrid = document.getElementById('catalogGrid');
const catalogSearch = document.getElementById('catalogSearch');
const catalogSort = document.getElementById('catalogSort');
const resultCount = document.getElementById('resultCount');

function renderCatalog(){
  const q = catalogSearch.value.trim().toLowerCase();
  const g = genreFilter.value;
  const l = languageFilter.value;
  let list = books.filter(b =>
    (!q || b.title.toLowerCase().includes(q) || b.author.toLowerCase().includes(q) || b.genre.toLowerCase().includes(q)) &&
    (g==='all' || b.genre===g) &&
    (l==='all' || b.language===l)
  );
  const sortKey = catalogSort.value;
  list = [...list].sort((a,b) => {
    if(sortKey === 'title') return a.title.localeCompare(b.title);
    if(sortKey === 'author') return a.author.localeCompare(b.author);
    if(sortKey === 'year') return a.year - b.year;
    if(sortKey === 'copies') return b.copies - a.copies;
    if(sortKey === 'value') return (b.copies*b.cost) - (a.copies*a.cost);
    return 0;
  });

  if(resultCount) resultCount.textContent = list.length + ' of ' + books.length + ' titles';

  const maxCopies = Math.max(...books.map(b=>b.copies));
  catalogGrid.innerHTML = list.map(b=>{
    const pct = Math.round((b.copies/maxCopies)*100);
    const out = copiesCurrentlyOut(b.id);
    const available = b.copies - out;
    const low = available <= 2;
    return `
    <div class="book-card ${low?'low':''}" style="position:relative;">
      ${b.custom ? `<button class="btn-small mc-remove" data-remove-id="${b.id}" title="Remove this book" style="position:absolute; top:12px; right:12px;">Remove</button>` : ''}
      <div class="bc-genre">${b.genre} · ${b.language}${b.custom ? ' · Added by you' : ''}</div>
      <h4>${b.title}</h4>
      <div class="bc-author">${b.author} · ${b.year > 0 ? b.year : Math.abs(b.year)+' BCE'}</div>
      <div class="bc-stock">
        <span>${available} of ${b.copies} available</span>
        <span>${money(b.copies*b.cost)} total</span>
      </div>
      <div class="bc-bar"><div class="bc-bar-fill" style="width:${pct}%"></div></div>
      <div style="margin-top:10px;">
        <button class="btn-small" style="border-color:var(--sage); color:var(--sage);"
          data-borrow-id="${b.id}" ${available<=0?'disabled':''}>
          ${available<=0 ? 'All copies out' : 'Borrow this book'}
        </button>
      </div>
    </div>
  `;
  }).join('');

  catalogGrid.querySelectorAll('[data-remove-id]').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      const id = Number(btn.getAttribute('data-remove-id'));
      customBooks = customBooks.filter(b=>b.id !== id);
      saveCustomBooks(customBooks);
      refreshBooksList();
      renderStats();
      populateFilters();
      renderCatalog();
    });
  });

  catalogGrid.querySelectorAll('[data-borrow-id]').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      const id = Number(btn.getAttribute('data-borrow-id'));
      openBorrowForm(id);
    });
  });

  if(list.length === 0){
    catalogGrid.innerHTML = '<p style="color:#B7AF95; padding:20px 0;">No books match your search.</p>';
  }
}
catalogSearch.addEventListener('input', renderCatalog);
genreFilter.addEventListener('change', renderCatalog);
languageFilter.addEventListener('change', renderCatalog);
catalogSort.addEventListener('change', renderCatalog);

// Deep-link support: catalog.html?q=Some+Title jumps in with that search
// pre-filled (used by the AI Recommend page's "View in catalog" links).
(function applyDeepLinkSearch(){
  const params = new URLSearchParams(window.location.search);
  const q = params.get('q');
  if(q){
    catalogSearch.value = q;
    renderCatalog();
    catalogSearch.scrollIntoView({behavior:'smooth', block:'center'});
  }
})();

/* ======================= ADD A NEW BOOK (saved to localStorage) ======================= */
const toggleAddBook = document.getElementById('toggleAddBook');
const addBookPanel = document.getElementById('addBookPanel');
const cancelAddBook = document.getElementById('cancelAddBook');
const addBookMsg = document.getElementById('addBookMsg');

if(toggleAddBook){
  toggleAddBook.addEventListener('click', ()=>{
    addBookPanel.classList.toggle('open');
  });
}
if(cancelAddBook){
  cancelAddBook.addEventListener('click', ()=>{
    addBookPanel.classList.remove('open');
    addBookPanel.reset();
    addBookMsg.textContent = '';
  });
}
if(addBookPanel){
  addBookPanel.addEventListener('submit', (e)=>{
    e.preventDefault();
    const title = document.getElementById('fTitle').value.trim();
    const author = document.getElementById('fAuthor').value.trim();
    const genre = document.getElementById('fGenre').value.trim();
    const language = document.getElementById('fLanguage').value.trim();
    const year = parseInt(document.getElementById('fYear').value, 10);
    const copies = parseInt(document.getElementById('fCopies').value, 10);
    const cost = parseInt(document.getElementById('fCost').value, 10);

    if(!title || !author || !genre || !language || isNaN(year) || isNaN(copies) || isNaN(cost) || copies < 1 || cost < 0){
      addBookMsg.textContent = 'Please fill in every field with a valid value.';
      addBookMsg.classList.add('error');
      return;
    }

    const newBook = {
      id: Date.now(),
      title, author, genre, language, year, copies, cost,
      custom: true
    };
    customBooks.push(newBook);
    saveCustomBooks(customBooks);
    refreshBooksList();

    renderStats();
    populateFilters();
    renderCatalog();

    addBookMsg.classList.remove('error');
    addBookMsg.textContent = `"${title}" was added and saved.`;
    addBookPanel.reset();
    setTimeout(()=>{ addBookMsg.textContent=''; }, 4000);
  });
}

/* ======================= BORROW A BOOK ======================= */
const borrowModalOverlay = document.getElementById('borrowModalOverlay');
const borrowForm = document.getElementById('borrowForm');
const borrowBookTitle = document.getElementById('borrowBookTitle');
const borrowMemberSelect = document.getElementById('borrowMemberSelect');
const cancelBorrow = document.getElementById('cancelBorrow');
const borrowMsg = document.getElementById('borrowMsg');
let borrowingBookId = null;

function openBorrowForm(bookId){
  const book = books.find(b=>b.id===bookId);
  if(!book) return;
  borrowingBookId = bookId;
  borrowBookTitle.textContent = book.title;
  borrowMsg.textContent = '';

  const members = loadMembers();
  if(members.length === 0){
    borrowMemberSelect.innerHTML = '<option value="">No members registered yet</option>';
  } else {
    borrowMemberSelect.innerHTML = members.map(m=>`<option value="${m.id}">${m.name} (${m.type})</option>`).join('');
  }
  borrowModalOverlay.style.display = 'flex';
}

function closeBorrowForm(){
  borrowModalOverlay.style.display = 'none';
  borrowingBookId = null;
}

cancelBorrow.addEventListener('click', closeBorrowForm);
borrowModalOverlay.addEventListener('click', (e)=>{
  if(e.target === borrowModalOverlay) closeBorrowForm();
});

borrowForm.addEventListener('submit', (e)=>{
  e.preventDefault();
  const book = books.find(b=>b.id===borrowingBookId);
  const members = loadMembers();
  const memberId = Number(borrowMemberSelect.value);
  const member = members.find(m=>m.id===memberId);

  if(!book || !member){
    borrowMsg.textContent = 'Please select a member first.';
    borrowMsg.classList.add('error');
    return;
  }

  const available = book.copies - copiesCurrentlyOut(book.id);
  if(available <= 0){
    borrowMsg.textContent = 'No copies available anymore — someone just borrowed the last one.';
    borrowMsg.classList.add('error');
    return;
  }

  const borrowedDate = TODAY.toISOString().slice(0,10);
  const dueDate = addDays(borrowedDate, 14);

  checkouts.push({
    id: Date.now(),
    bookId: book.id,
    bookTitle: book.title,
    memberId: member.id,
    memberName: member.name,
    borrowedDate,
    dueDate,
    returnedDate: null,
    status: 'Borrowed'
  });
  saveCheckouts(checkouts);

  closeBorrowForm();
  renderCatalog();
});

/* ======================= INITIAL RENDER ======================= */
renderStats();
populateFilters();
renderCatalog();

/* ======================= CHARTS (optional — page still works without them) ======================= */
try {
  if (typeof Chart === 'undefined') {
    throw new Error('Chart.js did not load (likely blocked or slow CDN connection)');
  }

  Chart.defaults.font.family = "'Inter', sans-serif";
  Chart.defaults.color = '#4B584F';

  // Genre breakdown (by title count) — top 12 genres to keep the chart readable
  const genreLabelsForChart = getGenreLabels();
  const genreCountsForChart = {};
  books.forEach(b => { genreCountsForChart[b.genre] = (genreCountsForChart[b.genre]||0)+1; });
  const genreTop = genreLabelsForChart.slice(0, 12);
  const genreValues = genreTop.map(g=>genreCountsForChart[g]);
  const genrePalette = ['#B8863F','#5C7F5F','#A63D33','#6E8F72','#D8B074','#8C5E3C','#3E5C48','#C97B63','#7A6B45','#9C8B5E','#4E6B5C','#B0724A'];
  new Chart(document.getElementById('genreChart'), {
    type:'bar',
    data:{
      labels: genreTop,
      datasets:[{ label:'Titles', data: genreValues, backgroundColor: genrePalette, borderRadius:3, maxBarThickness:22 }]
    },
    options:{
      indexAxis:'y',
      responsive:true, maintainAspectRatio:false,
      plugins:{ legend:{display:false} },
      scales:{ x:{ beginAtZero:true, grid:{color:'#E5DCC0'} }, y:{ grid:{display:false}, ticks:{ font:{size:10.5} } } }
    }
  });

  // Language breakdown (by title count)
  const languageLabelsForChart = getLanguageLabels();
  const languageCountsForChart = {};
  books.forEach(b => { languageCountsForChart[b.language] = (languageCountsForChart[b.language]||0)+1; });
  const langPalette = ['#B8863F','#5C7F5F','#A63D33','#6E8F72','#D8B074','#8C5E3C','#3E5C48','#C97B63'];
  new Chart(document.getElementById('authorChart'), {
    type:'doughnut',
    data:{
      labels: languageLabelsForChart,
      datasets:[{ data: languageLabelsForChart.map(l=>languageCountsForChart[l]), backgroundColor: langPalette, borderColor:'#F2EAD3', borderWidth:2 }]
    },
    options:{
      responsive:true, maintainAspectRatio:false,
      plugins:{ legend:{ position:'right', labels:{ boxWidth:12, font:{size:11} } } }
    }
  });
} catch (err) {
  console.warn('Charts could not be rendered:', err.message);
  ['genreChart','authorChart'].forEach(id=>{
    const canvas = document.getElementById(id);
    if(canvas && canvas.parentElement){
      canvas.parentElement.innerHTML = '<p style="color:#9a8f6a; font-size:13px;">Chart unavailable — Chart.js failed to load from the CDN. Check your internet connection and refresh.</p>';
    }
  });
}
