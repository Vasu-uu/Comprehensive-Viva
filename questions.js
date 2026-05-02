const rawQuestions = [
    {
        "question": "What does an operating system do?",
        "options": [
            "Manages computer hardware and software resources",
            "Compiles source code into machine code",
            "Browses the internet",
            "Designs user interfaces"
        ],
        "answerIndex": 0
    },
    {
        "question": "What does FAT mean?",
        "options": [
            "File Access Transfer",
            "File Allocation Table",
            "Folder Access Table",
            "Fast Allocation Transfer"
        ],
        "answerIndex": 1
    },
    {
        "question": "Which one of the following is not true?",
        "options": [
            "Kernel is the core of the operating system",
            "OS manages both hardware and software",
            "Operating systems are only used in desktop computers, not mobile devices",
            "A process is a program in active execution"
        ],
        "answerIndex": 2
    },
    {
        "question": "What is Interprocess communication?",
        "options": [
            "Communication between two operating systems",
            "Mechanism that allows processes to communicate and synchronize their actions",
            "The way hardware communicates with software",
            "Communication between the CPU and memory"
        ],
        "answerIndex": 1
    },
    {
        "question": "Messages sent by a process",
        "options": [
            "Can only be of fixed size",
            "Can only be of variable size",
            "Can be either of fixed or variable size",
            "Cannot be sent to other processes"
        ],
        "answerIndex": 2
    },
    {
        "question": "In shared Memory",
        "options": [
            "Processes can read and write to the same region of memory",
            "Memory is strictly isolated between processes",
            "Communication is slower than message passing",
            "Only the kernel can access it"
        ],
        "answerIndex": 0
    },
    {
        "question": "Bounded capacity and Unbounded capacity queues are referred to as",
        "options": [
            "Message queues",
            "Shared memory implementations",
            "Hardware interrupts",
            "CPU scheduling algorithms"
        ],
        "answerIndex": 0
    },
    {
        "question": "When several processes access the same data concurrently and the outcome of the execution depends on the particular order in which the access takes place is called",
        "options": [
            "Deadlock",
            "Race condition",
            "Starvation",
            "Synchronization"
        ],
        "answerIndex": 1
    },
    {
        "question": "If a process is executing in its critical section, then no other processes can be executing in their critical section. What is this condition called?",
        "options": [
            "Progress",
            "Bounded Waiting",
            "Mutual exclusion",
            "Deadlock avoidance"
        ],
        "answerIndex": 2
    },
    {
        "question": "Mutual exclusion can be provided by the",
        "options": [
            "CPU scheduler",
            "Mutex locks and semaphores",
            "Memory management unit",
            "File system"
        ],
        "answerIndex": 1
    },
    {
        "question": "Process synchronization can be done on",
        "options": [
            "Hardware level only",
            "Software level only",
            "Both hardware and software level",
            "Neither hardware nor software level"
        ],
        "answerIndex": 2
    },
    {
        "question": "Peterson's solution is restricted to ___ processes that alternate execution between their critical sections and remainder sections",
        "options": [
            "One",
            "Two",
            "Three",
            "Any number of"
        ],
        "answerIndex": 1
    },
    {
        "question": "We use the mutex lock to protect critical regions and thus prevent race conditions the term mutex is short for",
        "options": [
            "Mutual exclusion",
            "Mutating extension",
            "Mutex exclusion",
            "Multiple execution"
        ],
        "answerIndex": 0
    },
    {
        "question": "A system is in the safe state if ____________",
        "options": [
            "All processes are suspended",
            "The system can allocate resources to each process in some order and still avoid a deadlock",
            "The CPU utilization is at 100%",
            "There are no processes in the ready queue"
        ],
        "answerIndex": 1
    },
    {
        "question": "A classic ______ solution to the critical-section problem known as Peterson\u2019s solution",
        "options": [
            "Hardware-based",
            "Software-based",
            "Network-based",
            "Firmware-based"
        ],
        "answerIndex": 1
    },
    {
        "question": "Which one of the following is the deadlock avoidance algorithm?",
        "options": [
            "Banker's algorithm",
            "Round-robin algorithm",
            "Elevator algorithm",
            "Karn's algorithm"
        ],
        "answerIndex": 0
    },
    {
        "question": "What is the drawback of banker\u2019s algorithm?",
        "options": [
            "It works only with a single instance of each resource type",
            "It requires processes to state their maximum resource needs in advance",
            "It can only be used in batch operating systems",
            "It causes extreme CPU overhead for every process state"
        ],
        "answerIndex": 1
    },
    {
        "question": "A problem encountered in multitasking when a process is perpetually denied necessary resources is called",
        "options": [
            "Deadlock",
            "Starvation",
            "Inversion",
            "Aging"
        ],
        "answerIndex": 1
    },
    {
        "question": "Which one of the following is a visual ( mathematical ) way to determine the deadlock occurrence?",
        "options": [
            "Resource allocation graph",
            "Inverted page table",
            "Gantt chart",
            "Petri net"
        ],
        "answerIndex": 0
    },
    {
        "question": "If the resources are always preempted from the same process __________ can occur.",
        "options": [
            "Deadlock",
            "Starvation",
            "Thrashing",
            "Mutual exclusion"
        ],
        "answerIndex": 1
    },
    {
        "question": "In segmentation, each address is specified by",
        "options": [
            "A page number and a page offset",
            "A segment number and an offset",
            "A logical address and a physical address",
            "A base register and a limit register"
        ],
        "answerIndex": 1
    },
    {
        "question": "If there are 32 segments, each of size 1Kb, then the logical address should have",
        "options": [
            "13 bits",
            "14 bits",
            "15 bits",
            "16 bits"
        ],
        "answerIndex": 2
    },
    {
        "question": "A multilevel page table is preferred in comparison to a single level page table for translating virtual address to physical address because",
        "options": [
            "It reduces the memory access time to read or write a memory location",
            "It helps to reduce the size of page table needed to implement the virtual address space of a process",
            "It is required by the translation lookaside buffer",
            "It helps to reduce the number of page faults in page replacement algorithms"
        ],
        "answerIndex": 1
    },
    {
        "question": "The offset \u2018d\u2019 of the logical address must be",
        "options": [
            "Greater than segment limit",
            "Between 0 and segment limit",
            "Between 0 and the segment limit",
            "Less than the segment limit"
        ],
        "answerIndex": 3
    },
    {
        "question": "In paging the user provides only ________ which is partitioned by the hardware into ________ and ______",
        "options": [
            "Physical address, page number, offset",
            "Logical address, page number, offset",
            "Segment number, base, limit",
            "Page number, logical address, offset"
        ],
        "answerIndex": 1
    },
    {
        "question": "Consider a computer with 8 Mbytes of main memory and a 128K cache. The cache block size is 4 K. It uses a direct mapping scheme for cache management. How many different main memory blocks can map onto a given physical cache block?",
        "options": [
            "64",
            "256",
            "128",
            "32"
        ],
        "answerIndex": 0
    },
    {
        "question": "Which of the architecture is power efficient?",
        "options": [
            "RISC",
            "CISC",
            "EPIC",
            "VLIW"
        ],
        "answerIndex": 0
    },
    {
        "question": "What is computer architecture?",
        "options": [
            "The physical appearance of the computer",
            "The operational methods and interconnections of the hardware components",
            "The programming languages used to code software",
            "The design of the computer's operating system"
        ],
        "answerIndex": 1
    },
    {
        "question": "Which of the following is a type of computer architecture?",
        "options": [
            "Von Neumann architecture",
            "Harvard architecture",
            "Both Von Neumann and Harvard architecture",
            "Boolean architecture"
        ],
        "answerIndex": 2
    },
    {
        "question": "What does CSA stands for?",
        "options": [
            "Computer System Architecture",
            "Computer Software Architecture",
            "Central System Architecture",
            "Computer Server Architecture"
        ],
        "answerIndex": 0
    },
    {
        "question": "Floating point representation is used to store",
        "options": [
            "Boolean values",
            "Whole numbers",
            "Real integers",
            "Real numbers"
        ],
        "answerIndex": 3
    },
    {
        "question": "Assembly language",
        "options": [
            "Uses alphabetic codes in place of binary numbers used in machine language",
            "Is the easiest language to write programs",
            "Need not be translated into machine language",
            "Is an object-oriented programming language"
        ],
        "answerIndex": 0
    },
    {
        "question": "In computers, subtraction is generally carried out by",
        "options": [
            "9's complement",
            "10's complement",
            "1's complement",
            "2's complement"
        ],
        "answerIndex": 3
    },
    {
        "question": "To reduce the memory access time we generally make use of",
        "options": [
            "Heaps",
            "Higher capacity RAMs",
            "SDRAMs",
            "Cache memory"
        ],
        "answerIndex": 3
    },
    {
        "question": "The main virtue for using single Bus structure is",
        "options": [
            "Fast data transfers",
            "Cost effective connectivity and speed",
            "High performance",
            "Cost effective connectivity and ease of attaching peripheral devices"
        ],
        "answerIndex": 3
    },
    {
        "question": "To extend the connectivity of the processor bus we use",
        "options": [
            "PCI bus",
            "SCSI bus",
            "Controllers",
            "Multiple buses"
        ],
        "answerIndex": 0
    },
    {
        "question": "The register Connected to the Processor bus is a single-way transfer capable?",
        "options": [
            "True",
            "False",
            "Depends on the processor",
            "Only for specific architectures"
        ],
        "answerIndex": 1
    },
    {
        "question": "In multiple Bus organisation, the registers are collectively placed and referred as",
        "options": [
            "Set registers",
            "Register file",
            "Register block",
            "Map registers"
        ],
        "answerIndex": 1
    },
    {
        "question": "______ are used to overcome the difference in data transfer speeds of various devices.",
        "options": [
            "Speed enhancing circuitry",
            "Bridge circuits",
            "Multiple Buses",
            "Buffer registers"
        ],
        "answerIndex": 3
    },
    {
        "question": "IBM developed a bus standard for their line of computers \u2018PC AT\u2019 called _____",
        "options": [
            "IBUS",
            "ISA",
            "PCI",
            "M-BUS"
        ],
        "answerIndex": 1
    },
    {
        "question": "The ALU gives the output of the operations and the output is stored in the",
        "options": [
            "Memory Devices",
            "Registers",
            "Flags",
            "Output Unit"
        ],
        "answerIndex": 1
    },
    {
        "question": "The process of division on memory spaces is called",
        "options": [
            "Paging",
            "Segmentation",
            "Bifurcation",
            "Dynamic Partitioning"
        ],
        "answerIndex": 1
    },
    {
        "question": "The bitwise complement of 0 is",
        "options": [
            "0",
            "1",
            "-1",
            "Infinity"
        ],
        "answerIndex": 1
    },
    {
        "question": "Which of the following is used for binary multiplication?",
        "options": [
            "Booth's algorithm",
            "Restoring algorithm",
            "Non-restoring algorithm",
            "Karnaugh map"
        ],
        "answerIndex": 0
    },
    {
        "question": "If Booth\u2019s Multiplication is performed on the numbers 22*3, then what is 3 referred to as _________",
        "options": [
            "Accumulator",
            "Multiplicand",
            "Quotient",
            "Multiplier"
        ],
        "answerIndex": 3
    },
    {
        "question": "What is the default value of accumulator in booth\u2019s multiplication of two 4-bit binary numbers?",
        "options": [
            "0000",
            "0001",
            "1111",
            "1000"
        ],
        "answerIndex": 0
    },
    {
        "question": "Which one of the following is a multiplication algorithm?",
        "options": [
            "Booth's algorithm",
            "Restoring algorithm",
            "K-Map",
            "Dijkstra's algorithm"
        ],
        "answerIndex": 0
    },
    {
        "question": "Booth algorithm gives procedure for multiplying binary integers in",
        "options": [
            "Sign-magnitude representation",
            "1's complement representation",
            "2's complement representation",
            "BCD representation"
        ],
        "answerIndex": 2
    },
    {
        "question": "In a half-adder, CARRY is obtained by using",
        "options": [
            "OR gate",
            "AND gate",
            "XOR gate",
            "NAND gate"
        ],
        "answerIndex": 1
    },
    {
        "question": "In multiplication algorithm, after the initialization the ____________ bit of the multiplier in Qn is tested.",
        "options": [
            "Most significant",
            "Least significant",
            "Middle",
            "Second"
        ],
        "answerIndex": 1
    },
    {
        "question": "Which shift is used in multiplication algorithm?",
        "options": [
            "Logical shift right",
            "Logical shift left",
            "Arithmetic shift right",
            "Arithmetic shift left"
        ],
        "answerIndex": 2
    },
    {
        "question": "In multiplication algorithm, shifting operation is done on?",
        "options": [
            "Multiplier register",
            "Multiplicand register",
            "Accumulator and Multiplier register simultaneously",
            "Accumulator and Multiplicand register"
        ],
        "answerIndex": 2
    },
    {
        "question": "The name hardwired came because the sequence of operations carried out is determined by the wiring",
        "options": [
            "True",
            "False",
            "Partially true",
            "Applies only to microprogrammed control"
        ],
        "answerIndex": 0
    },
    {
        "question": "The disadvantage/s of the hardwired approach is",
        "options": [
            "It is less flexible",
            "It cannot be easily modified",
            "It is more complex to design",
            "All of the above"
        ],
        "answerIndex": 3
    },
    {
        "question": "The advantage of I/O mapped devices to memory mapped is",
        "options": [
            "The former offers faster transfer of data",
            "The devices connected using I/O mapping have a bigger buffer space",
            "The devices have to deal with fewer address lines",
            "No advantage as such"
        ],
        "answerIndex": 2
    },
    {
        "question": "To overcome the lag in the operating speeds of the I/O device and the processor we use",
        "options": [
            "Buffer spaces",
            "Status flags",
            "Interrupt signals",
            "Exceptions"
        ],
        "answerIndex": 0
    },
    {
        "question": "The method of accessing the I/O devices by repeatedly checking the status flags is",
        "options": [
            "Programmed I/O",
            "Memory-mapped I/O",
            "I/O mapped",
            "Interrupt-driven I/O"
        ],
        "answerIndex": 0
    },
    {
        "question": "The method of synchronising the processor with the I/O device in which the device sends a signal when it is ready is?",
        "options": [
            "Exceptions",
            "Signal handling",
            "Interrupts",
            "DMA"
        ],
        "answerIndex": 2
    },
    {
        "question": "Whenever the data is found in the cache memory it is called as",
        "options": [
            "Cache miss",
            "Cache found",
            "Cache hit",
            "Cache success"
        ],
        "answerIndex": 2
    },
    {
        "question": "When the data at a location in cache is different from the data located in the main memory, the cache is called _____________",
        "options": [
            "Unique",
            "Inconsistent",
            "Variable",
            "Faulty"
        ],
        "answerIndex": 1
    },
    {
        "question": "In ____________ mapping, the data can be mapped anywhere in the Cache Memory.",
        "options": [
            "Associative",
            "Direct",
            "Set Associative",
            "Indirect"
        ],
        "answerIndex": 0
    },
    {
        "question": "The effectiveness of the cache memory is based on the property of ________",
        "options": [
            "Locality of reference",
            "Memory localization",
            "Memory size",
            "Data clustering"
        ],
        "answerIndex": 0
    },
    {
        "question": "The correspondence between the main memory blocks and those in the cache is given by _________",
        "options": [
            "Hash function",
            "Mapping function",
            "Locale function",
            "Assign function"
        ],
        "answerIndex": 1
    },
    {
        "question": "Who created the first DBMS?",
        "options": [
            "Edgar Frank Codd",
            "Charles Bachman",
            "Charles Babbage",
            "Sharon B. Codd"
        ],
        "answerIndex": 1
    },
    {
        "question": "Which of the following is known as a set of entities of the same type that share same properties, or attributes?",
        "options": [
            "Relation set",
            "Tuples",
            "Entity set",
            "Entity Relation model"
        ],
        "answerIndex": 2
    },
    {
        "question": "What is a relation in RDBMS?",
        "options": [
            "Table",
            "Key",
            "Row",
            "Column"
        ],
        "answerIndex": 0
    },
    {
        "question": "Which of the following is the full form of RDBMS?",
        "options": [
            "Relational Data Management System",
            "Relational Database Management System",
            "Relative Database Management System",
            "Regional Data Management System"
        ],
        "answerIndex": 1
    },
    {
        "question": "What is a database?",
        "options": [
            "Organized collection of information that cannot be accessed",
            "Collection of data or information without organizing",
            "Organized collection of data or information",
            "Hardware component"
        ],
        "answerIndex": 2
    },
    {
        "question": "Which type of data can be stored in the database?",
        "options": [
            "Image oriented data",
            "Text, files containing data",
            "Data in the form of audio or video",
            "All of the above"
        ],
        "answerIndex": 3
    },
    {
        "question": "If a set is a collection of values given by the select clause, The ______ connective tests for set membership",
        "options": [
            "IN",
            "AND",
            "OR",
            "LIKE"
        ],
        "answerIndex": 0
    },
    {
        "question": "State true or false : Nested Subqueries cannot be used for comparing two different sets",
        "options": [
            "True",
            "False",
            "Only in Oracle",
            "Only in MySQL"
        ],
        "answerIndex": 1
    },
    {
        "question": "What is a correlated sub-query?",
        "options": [
            "An independent query that uses the correlation name of another independent query",
            "A sub-query that uses the correlation name of an outer query",
            "A sub-query that substitutes the names of the outer query",
            "A sub-query that does not depend on its outer query\u2019s correlation names"
        ],
        "answerIndex": 1
    },
    {
        "question": "The _________ construct returns true if the argument in the sub-query is void of duplicates",
        "options": [
            "UNIQUE",
            "EXISTS",
            "IN",
            "ANY"
        ],
        "answerIndex": 0
    },
    {
        "question": "SQL subqueries that can occur wherever a value is permitted provided the subquery gives only one tuple with a single attribute are called _________",
        "options": [
            "Scalar subqueries",
            "Table subqueries",
            "Row subqueries",
            "Correlated subqueries"
        ],
        "answerIndex": 0
    },
    {
        "question": "What is a subquery?",
        "options": [
            "A subquery is a select-from-where expression that is nested within another query",
            "A subquery is any query that is nested within another query",
            "A subquery is a relation that is externally specified which can be used to handle data in queries",
            "A subquery is a condition that excludes all the invalid tuples from the database"
        ],
        "answerIndex": 0
    },
    {
        "question": "Which of the following is TRUE?",
        "options": [
            "Every relation in 2NF is also in BCNF",
            "A relation R is in 3NF if every non-prime attribute of R is fully functionally dependent on every key of R",
            "Every relation in BCNF is also in 3NF",
            "No relation can be in both BCNF and 3NF"
        ],
        "answerIndex": 2
    },
    {
        "question": "We can use the following three rules to find logically implied functional dependencies. This collection of rules is called",
        "options": [
            "Armstrong's Axioms",
            "Codd's Rules",
            "Boyce-Codd Rules",
            "Normalization Axioms"
        ],
        "answerIndex": 0
    },
    {
        "question": "Which of the following is not Armstrong\u2019s Axiom?",
        "options": [
            "Reflexivity rule",
            "Transitivity rule",
            "Pseudotransitivity rule",
            "Augmentation rule"
        ],
        "answerIndex": 2
    },
    {
        "question": "We can use the following three rules to find logically implied functional dependencies. This collection of rules is called",
        "options": [
            "Armstrong's Axioms",
            "Database Normalization Rules",
            "Relational Calculus Rules",
            "Dependency Matrix"
        ],
        "answerIndex": 0
    },
    {
        "question": "A functional dependency f on R is _______ by a set of functional dependencies F on r if every instance of r(R) that satisfies f also satisfies F.",
        "options": [
            "Derived",
            "Implied",
            "Logically implied",
            "Augmented"
        ],
        "answerIndex": 2
    },
    {
        "question": "If F is a set of functional dependencies, then the closure of F is denoted by?",
        "options": [
            "F+",
            "F*",
            "F-",
            "F#"
        ],
        "answerIndex": 0
    },
    {
        "question": "If a functional dependency is reflexive, B is a subset of A and A is the set of attributes, then",
        "options": [
            "A \u2192 B",
            "B \u2192 A",
            "A = B",
            "B \u2282 A"
        ],
        "answerIndex": 0
    },
    {
        "question": "Armstrong axioms are called sound because?",
        "options": [
            "They generate all possible functional dependencies",
            "They generate only those functional dependencies that actually hold",
            "They apply to all database models",
            "They remove anomalies automatically"
        ],
        "answerIndex": 1
    },
    {
        "question": "A management procedure called ___ control is required to control the process of concurrently performing operations on a database.",
        "options": [
            "Concurrency",
            "Transaction",
            "Database",
            "Process"
        ],
        "answerIndex": 0
    },
    {
        "question": "The concurrent execution of the database in a ____-user system refers to the fact that multiple users are able to access and use it at the same time.",
        "options": [
            "Single",
            "Multi",
            "Network",
            "Distributed"
        ],
        "answerIndex": 1
    },
    {
        "question": "When dealing with database transactions, there is often a need for multiple users to use a database to perform different operations. In this case, ___ of the database occurs.",
        "options": [
            "Locking",
            "Concurrent execution",
            "Starvation",
            "Deadlock"
        ],
        "answerIndex": 1
    },
    {
        "question": "During simultaneous execution, each operation should be performed interleaved with the others, ensuring that there is no interference with the other operations. This maintains a database ___.",
        "options": [
            "Consistency",
            "Availability",
            "Durability",
            "Isolation"
        ],
        "answerIndex": 0
    },
    {
        "question": "How many concurrency problems are there?",
        "options": [
            "Two",
            "Three",
            "Four",
            "Five"
        ],
        "answerIndex": 1
    },
    {
        "question": "Which of the following is a concurrency problem?",
        "options": [
            "Dirty read",
            "Data independence",
            "Data mapping",
            "Data abstraction"
        ],
        "answerIndex": 0
    },
    {
        "question": "If a transaction has obtained a __________ lock, it can read but cannot write on the item",
        "options": [
            "Exclusive",
            "Shared",
            "Write",
            "Update"
        ],
        "answerIndex": 1
    },
    {
        "question": "A transaction can proceed only after the concurrency control manager ________ the lock to the transaction",
        "options": [
            "Denies",
            "Grants",
            "Releases",
            "Upgrades"
        ],
        "answerIndex": 1
    },
    {
        "question": "If a transaction can be granted a lock on an item immediately in spite of the presence of another mode, then the two modes are said to be ________",
        "options": [
            "Incompatible",
            "Compatible",
            "Exclusive",
            "Shared"
        ],
        "answerIndex": 1
    },
    {
        "question": "The situation where no transaction can proceed with normal execution is known as ________",
        "options": [
            "Starvation",
            "Deadlock",
            "Isolation",
            "Concurrency"
        ],
        "answerIndex": 1
    },
    {
        "question": "The protocol that indicates when a transaction may lock and unlock each of the data items is called as __________",
        "options": [
            "Locking protocol",
            "Timestamp ordering protocol",
            "Validation based protocol",
            "Graph based protocol"
        ],
        "answerIndex": 0
    },
    {
        "question": "If a transaction may release locks but may not obtain any locks, it is said to be in ______ phase",
        "options": [
            "Growing",
            "Shrinking",
            "Locked",
            "Released"
        ],
        "answerIndex": 1
    },
    {
        "question": "What is the time complexity of binary search in the worst-case scenario",
        "options": [
            "O(1)",
            "O(n)",
            "O(log n)",
            "O(n^2)"
        ],
        "answerIndex": 2
    },
    {
        "question": "Which of the following data structures is best suited for implementing a LIFO (Last In, First Out) behavior?",
        "options": [
            "Queue",
            "Stack",
            "Linked List",
            "Tree"
        ],
        "answerIndex": 1
    },
    {
        "question": "In a sparse matrix representation, which data structure is commonly used to store non-zero elements?",
        "options": [
            "Array",
            "Stack",
            "Linked List",
            "Queue"
        ],
        "answerIndex": 2
    },
    {
        "question": "Which of the following sorting algorithms has a worst-case time complexity of O(n^2)?",
        "options": [
            "Merge Sort",
            "Quick Sort",
            "Heap Sort",
            "Radix Sort"
        ],
        "answerIndex": 1
    },
    {
        "question": "In a queue, which operation inserts an element at the rear end?",
        "options": [
            "Push",
            "Pop",
            "Enqueue",
            "Dequeue"
        ],
        "answerIndex": 2
    },
    {
        "question": "Which of the following is true about depth-first search (DFS)?",
        "options": [
            "It uses a queue",
            "It explores level by level",
            "It explores as far as possible along each branch before backtracking",
            "It always finds the shortest path in an unweighted graph"
        ],
        "answerIndex": 2
    },
    {
        "question": "Which of the following is a disadvantage of a singly linked list compared to a doubly linked list",
        "options": [
            "It requires more memory per node",
            "It cannot be traversed in reverse direction",
            "It is harder to implement",
            "It takes longer to insert a node at the head"
        ],
        "answerIndex": 1
    },
    {
        "question": "Which type of linked list allows traversal from the last node to the first node",
        "options": [
            "Singly Linked List",
            "Doubly Linked List",
            "Circular Linked List",
            "Linear Linked List"
        ],
        "answerIndex": 2
    },
    {
        "question": "Which of the following is a binary tree where each node has at most two children",
        "options": [
            "B-Tree",
            "Binary Tree",
            "AVL Tree",
            "Trie"
        ],
        "answerIndex": 1
    },
    {
        "question": "Which of the following is true about a binary search tree (BST)",
        "options": [
            "Left child is greater than parent",
            "Right child is less than parent",
            "Left child is less than parent, right child is greater",
            "Nodes are not ordered"
        ],
        "answerIndex": 2
    },
    {
        "question": "Which data structure is used for implementing priority queues",
        "options": [
            "Stack",
            "Heap",
            "Linked List",
            "Array"
        ],
        "answerIndex": 1
    },
    {
        "question": "Which data structure is used for implementing depth-first search (DFS)",
        "options": [
            "Queue",
            "Stack",
            "Heap",
            "Graph"
        ],
        "answerIndex": 1
    },
    {
        "question": "Which of the following is NOT an application of graphs in data structures",
        "options": [
            "Finding shortest path",
            "Representing networks",
            "Evaluating arithmetic expressions",
            "Modeling social networks"
        ],
        "answerIndex": 2
    },
    {
        "question": "In which of the following scenarios would a graph data structure be most suitable",
        "options": [
            "Implementing a compiler syntax tree",
            "Scheduling tasks with dependencies",
            "Creating a text editor undo feature",
            "Sorting a list of numbers"
        ],
        "answerIndex": 1
    },
    {
        "question": "In which of the following scenarios would a graph data structure be most suitable",
        "options": [
            "Network routing algorithms",
            "Database indexing",
            "File system hierarchies",
            "Memory management"
        ],
        "answerIndex": 0
    },
    {
        "question": "Which algorithm is commonly used to find the shortest path between two nodes in a weighted graph",
        "options": [
            "Breadth-First Search",
            "Depth-First Search",
            "Dijkstra's Algorithm",
            "Kruskal's Algorithm"
        ],
        "answerIndex": 2
    },
    {
        "question": "Which of the following is an example of an unweighted graph",
        "options": [
            "City roadmap with distances",
            "Social network connections",
            "Flight network with ticket prices",
            "Computer network with latency times"
        ],
        "answerIndex": 1
    },
    {
        "question": "Which data structure is typically used to implement graphs efficiently",
        "options": [
            "Adjacency matrix or Adjacency list",
            "Hash table",
            "Binary search tree",
            "Stack"
        ],
        "answerIndex": 0
    },
    {
        "question": "Which algorithm is commonly used to detect cycles in a graph",
        "options": [
            "Dijkstra's Algorithm",
            "Prim's Algorithm",
            "Depth-First Search",
            "Binary Search"
        ],
        "answerIndex": 2
    },
    {
        "question": "Which of the following is not a comparison-based sorting algorithm",
        "options": [
            "Quick Sort",
            "Merge Sort",
            "Radix Sort",
            "Heap Sort"
        ],
        "answerIndex": 2
    },
    {
        "question": "Which sorting algorithm has the best average-case time complexity",
        "options": [
            "Bubble Sort",
            "Insertion Sort",
            "Selection Sort",
            "Merge Sort"
        ],
        "answerIndex": 3
    },
    {
        "question": "Which sorting algorithm is most suitable for sorting a linked list",
        "options": [
            "Quick Sort",
            "Merge Sort",
            "Heap Sort",
            "Radix Sort"
        ],
        "answerIndex": 1
    },
    {
        "question": "Which of the following is NOT a characteristic of a good hash function",
        "options": [
            "Fast to compute",
            "Minimizes collisions",
            "Distributes keys evenly",
            "Generates predictable values for security"
        ],
        "answerIndex": 3
    },
    {
        "question": "Which hashing technique is vulnerable to clustering",
        "options": [
            "Linear Probing",
            "Quadratic Probing",
            "Double Hashing",
            "Separate Chaining"
        ],
        "answerIndex": 0
    },
    {
        "question": "Which sorting algorithm does not depend on swapping elements directly to sort",
        "options": [
            "Bubble Sort",
            "Quick Sort",
            "Counting Sort",
            "Selection Sort"
        ],
        "answerIndex": 2
    },
    {
        "question": "Which sorting algorithm does not depend on swapping elements directly to sort",
        "options": [
            "Merge Sort",
            "Quick Sort",
            "Bubble Sort",
            "Heap Sort"
        ],
        "answerIndex": 0
    },
    {
        "question": "Which sorting algorithm is most efficient for small datasets and partially sorted arrays",
        "options": [
            "Merge Sort",
            "Heap Sort",
            "Insertion Sort",
            "Quick Sort"
        ],
        "answerIndex": 2
    },
    {
        "question": "Which of the following is NOT an in-place sorting algorithm",
        "options": [
            "Quick Sort",
            "Merge Sort",
            "Heap Sort",
            "Selection Sort"
        ],
        "answerIndex": 1
    },
    {
        "question": "Which hashing technique uses chaining to resolve collisions",
        "options": [
            "Open Addressing",
            "Separate Chaining",
            "Linear Probing",
            "Quadratic Probing"
        ],
        "answerIndex": 1
    },
    {
        "question": "Which sorting algorithm typically uses the least amount of extra memory space",
        "options": [
            "Merge Sort",
            "Heap Sort",
            "Radix Sort",
            "Counting Sort"
        ],
        "answerIndex": 1
    },
    {
        "question": "The transition function of an NFA is defined as",
        "options": [
            "\u03b4: Q \u00d7 \u03a3 \u2192 Q",
            "\u03b4: Q \u00d7 \u03a3 \u2192 2^Q",
            "\u03b4: Q \u00d7 \u03a3 \u2192 \u03a3",
            "\u03b4: Q \u00d7 \u0393 \u2192 Q \u00d7 \u0393"
        ],
        "answerIndex": 1
    },
    {
        "question": "The power set construction is used to convert",
        "options": [
            "NFA to DFA",
            "DFA to NFA",
            "PDA to CFG",
            "CFG to PDA"
        ],
        "answerIndex": 0
    },
    {
        "question": "The main advantage of NFA over DFA is",
        "options": [
            "It is faster to execute",
            "It uses less memory",
            "It is easier to construct for complex languages",
            "It can accept context-free languages"
        ],
        "answerIndex": 2
    },
    {
        "question": "NFA stands for",
        "options": [
            "Non-deterministic Finite Automaton",
            "Non-finite Automaton",
            "Null Finite Automaton",
            "Nested Finite Automaton"
        ],
        "answerIndex": 0
    },
    {
        "question": "The transition function in a DFA is defined as",
        "options": [
            "\u03b4: Q \u00d7 \u03a3 \u2192 Q",
            "\u03b4: Q \u00d7 \u03a3 \u2192 2^Q",
            "\u03b4: Q \u00d7 \u0393 \u2192 Q",
            "\u03b4: 2^Q \u00d7 \u03a3 \u2192 Q"
        ],
        "answerIndex": 0
    },
    {
        "question": "What does \u03b5 symbolize in an NFA with \u03b5 transitions",
        "options": [
            "An error state",
            "An empty string or null transition",
            "An end of string marker",
            "An accepting state"
        ],
        "answerIndex": 1
    },
    {
        "question": "What does DFA stand for",
        "options": [
            "Deterministic Finite Automaton",
            "Direct Finite Automaton",
            "Discrete Finite Automaton",
            "Dynamic Finite Automaton"
        ],
        "answerIndex": 0
    },
    {
        "question": "Which of the following machines can accept only regular languages",
        "options": [
            "Pushdown Automaton",
            "Finite Automaton",
            "Linear Bounded Automaton",
            "Turing Machine"
        ],
        "answerIndex": 1
    },
    {
        "question": "Regular grammar generates",
        "options": [
            "Regular languages",
            "Context-free languages",
            "Context-sensitive languages",
            "Recursively enumerable languages"
        ],
        "answerIndex": 0
    },
    {
        "question": "Which of the following is NOT a component of a regular grammar",
        "options": [
            "Set of non-terminals",
            "Set of terminals",
            "Production rules",
            "Stack memory"
        ],
        "answerIndex": 3
    },
    {
        "question": "Pumping Lemma is used to prove that a language is",
        "options": [
            "Regular",
            "Not regular",
            "Context-free",
            "Context-sensitive"
        ],
        "answerIndex": 1
    },
    {
        "question": "Which of the following statements is true regarding the equivalence of DFA and NFA",
        "options": [
            "Every DFA is an NFA, but not every NFA can be converted to a DFA",
            "Every NFA can be converted into an equivalent DFA",
            "NFAs are more powerful than DFAs",
            "DFAs are more powerful than NFAs"
        ],
        "answerIndex": 1
    },
    {
        "question": "The Chomsky Normal Form (CNF) simplifies the parsing process by",
        "options": [
            "Allowing only rules of the form A \u2192 BC or A \u2192 a",
            "Allowing epsilon productions",
            "Allowing rules of the form A \u2192 aB",
            "Using a stack"
        ],
        "answerIndex": 0
    },
    {
        "question": "Ambiguity in context-free grammars can lead to",
        "options": [
            "Multiple valid parse trees for the same string",
            "Infinite loops during parsing",
            "Inability to accept context-free languages",
            "Conversion to regular grammars"
        ],
        "answerIndex": 0
    },
    {
        "question": "Context-free grammars are used to describe languages that can be recognized by",
        "options": [
            "Finite Automata",
            "Pushdown Automata",
            "Linear Bounded Automata",
            "Turing Machines"
        ],
        "answerIndex": 1
    },
    {
        "question": "The Myhill-Nerode theorem is based on the idea of distinguishing:",
        "options": [
            "Equivalence classes of strings",
            "Terminals and non-terminals",
            "Pushdown automata states",
            "Regular expressions"
        ],
        "answerIndex": 0
    },
    {
        "question": "In DFA state minimization, two states are considered equivalent if:",
        "options": [
            "They both have self-loops",
            "They transition to the same state for every input symbol and are both either accepting or rejecting",
            "They are both start states",
            "They have the same name"
        ],
        "answerIndex": 1
    },
    {
        "question": "Greibach Normal Form (GNF) allows production rules to have",
        "options": [
            "A single terminal followed by any number of non-terminals",
            "Only two non-terminals on the right side",
            "Only terminals on the left side",
            "Epsilon transitions"
        ],
        "answerIndex": 0
    },
    {
        "question": "Nondeterministic Pushdown Automata (NDPA) is an extension of:",
        "options": [
            "NFA with a stack",
            "DFA with a queue",
            "Turing Machine with two tapes",
            "LBA with a stack"
        ],
        "answerIndex": 0
    },
    {
        "question": "The primary difference between a PDA and a NPDA is",
        "options": [
            "A PDA uses a queue, whereas an NPDA uses a stack",
            "An NPDA allows multiple choices for a single input symbol and stack top",
            "A PDA is more powerful than an NPDA",
            "An NPDA does not use a stack"
        ],
        "answerIndex": 1
    },
    {
        "question": "A NPDA with multiple possible transitions for a given input symbol and state is an example of",
        "options": [
            "Determinism",
            "Non-determinism",
            "Context-sensitivity",
            "Regularity"
        ],
        "answerIndex": 1
    },
    {
        "question": "Pumping Lemma for Context-Free Languages is used to",
        "options": [
            "Prove a language is context-free",
            "Prove a language is NOT context-free",
            "Convert CFG to PDA",
            "Minimize a PDA"
        ],
        "answerIndex": 1
    },
    {
        "question": "Closure properties of Context-Free Languages include",
        "options": [
            "Union, concatenation, and Kleene star",
            "Intersection and complement",
            "Difference and intersection",
            "Only union"
        ],
        "answerIndex": 0
    },
    {
        "question": "Context-Sensitive Grammar (CSG) is a type of grammar that generates",
        "options": [
            "Regular languages",
            "Context-free languages",
            "Context-sensitive languages",
            "Recursively enumerable languages"
        ],
        "answerIndex": 2
    },
    {
        "question": "Linear Bounded Automata (LBA) are a restricted form of:",
        "options": [
            "Finite Automata",
            "Pushdown Automata",
            "Turing Machines",
            "Registers"
        ],
        "answerIndex": 2
    },
    {
        "question": "The tape of a Linear Bounded Automaton (LBA) is:",
        "options": [
            "Infinite in both directions",
            "Bounded by the length of the input string",
            "Read-only",
            "Write-only"
        ],
        "answerIndex": 1
    },
    {
        "question": "Recursive languages are closed under:",
        "options": [
            "Union, intersection, and complement",
            "Only union",
            "Only intersection",
            "Kleene star but not complement"
        ],
        "answerIndex": 0
    },
    {
        "question": "The Chomsky hierarchy provides a framework for classifying:",
        "options": [
            "Operating systems",
            "Hardware architectures",
            "Formal languages and grammars",
            "Network protocols"
        ],
        "answerIndex": 2
    },
    {
        "question": "Turing-recognizable languages are also known as:",
        "options": [
            "Regular languages",
            "Context-free languages",
            "Recursive languages",
            "Recursively enumerable languages"
        ],
        "answerIndex": 3
    },
    {
        "question": "Linear Bounded Automata (LBA) have limitations in terms of:",
        "options": [
            "The alphabet size",
            "The number of states",
            "The amount of tape that can be used",
            "The execution speed"
        ],
        "answerIndex": 2
    },
    {
        "question": "A language is recursively enumerable if:",
        "options": [
            "It can be accepted by a Turing machine",
            "It can be decided by a Turing machine",
            "It is accepted by a Pushdown automaton",
            "It can be parsed by a regular expression"
        ],
        "answerIndex": 0
    },
    {
        "question": "BIOS is used?",
        "options": [
            "By operating system to hardware",
            "By compiler to generate code",
            "By users to open applications",
            "To boot up the system"
        ],
        "answerIndex": 3
    },
    {
        "question": "In infix to postfix conversion, which operator has the highest precedence",
        "options": [
            "+",
            "*",
            "^",
            "/"
        ],
        "answerIndex": 2
    },
    {
        "question": "Which data structure is commonly used to implement a stack",
        "options": [
            "Array or Linked List",
            "Queue",
            "Tree",
            "Graph"
        ],
        "answerIndex": 0
    },
    {
        "question": "Which data structure is typically used to evaluate postfix expressions",
        "options": [
            "Queue",
            "Stack",
            "Tree",
            "Hash Table"
        ],
        "answerIndex": 1
    },
    {
        "question": "What does the term \"asymptotic notation\" refer to in algorithm analysis?",
        "options": [
            "Exact running time of an algorithm",
            "Mathematical bounds on time/space complexity as input size grows",
            "Memory used by variables",
            "The number of lines of code"
        ],
        "answerIndex": 1
    },
    {
        "question": "Which of the following notations represents the worst-case time complexity of an algorithm?",
        "options": [
            "Big-O (O)",
            "Omega (\u03a9)",
            "Theta (\u0398)",
            "Little-o (o)"
        ],
        "answerIndex": 0
    },
    {
        "question": "Space complexity includes the memory required for which of the following?",
        "options": [
            "Instruction space only",
            "Data space only",
            "Instruction space, data space, and environment stack space",
            "Environment stack space only"
        ],
        "answerIndex": 2
    },
    {
        "question": "Which data structure is best suited for expression evaluation?",
        "options": [
            "Queue",
            "Stack",
            "Linked List",
            "Graph"
        ],
        "answerIndex": 1
    },
    {
        "question": "A sparse matrix is one where the number of non-zero elements is:",
        "options": [
            "Equal to the number of zero elements",
            "Significantly greater than zero elements",
            "Significantly less than the total number of elements",
            "Exactly half of the total elements"
        ],
        "answerIndex": 2
    },
    {
        "question": "Which of the following is NOT an advantage of using stacks?",
        "options": [
            "LIFO behavior",
            "Fast memory allocation",
            "Random access to elements",
            "Easy implementation of recursion"
        ],
        "answerIndex": 2
    },
    {
        "question": "Which of the following operations can be efficiently implemented using a queue?",
        "options": [
            "Undo operation",
            "Breadth-First Search (BFS)",
            "Depth-First Search (DFS)",
            "Function call stack"
        ],
        "answerIndex": 1
    },
    {
        "question": "Which data structure allows insertion and deletion at both ends?",
        "options": [
            "Stack",
            "Queue",
            "Priority Queue",
            "Deque (Double-Ended Queue)"
        ],
        "answerIndex": 3
    },
    {
        "question": "Which of the following is NOT a stack application?",
        "options": [
            "Balancing of symbols",
            "Infix to postfix conversion",
            "Job scheduling in OS",
            "Evaluating postfix expressions"
        ],
        "answerIndex": 2
    },
    {
        "question": "In a queue, deletion occurs at the:",
        "options": [
            "Rear",
            "Front",
            "Middle",
            "Both ends"
        ],
        "answerIndex": 1
    },
    {
        "question": "Which of the following statements is true for a singly linked list?",
        "options": [
            "Nodes contain pointers to both previous and next nodes",
            "Traversal is possible in both directions",
            "It is impossible to delete the last node without traversing the whole list from the head",
            "The memory size allocated for it is fixed"
        ],
        "answerIndex": 2
    },
    {
        "question": "What is a circular linked list?",
        "options": [
            "A linked list where the first node points to the last node",
            "A linked list where nodes are arranged in a circular memory block",
            "A linked list where the last node points back to the first node",
            "A linked list that can only store numeric values"
        ],
        "answerIndex": 2
    },
    {
        "question": "Which traversal method visits nodes in the order: left subtree \u2192 root \u2192 right subtree?",
        "options": [
            "Preorder",
            "Inorder",
            "Postorder",
            "Level-order"
        ],
        "answerIndex": 1
    },
    {
        "question": "In a binary search tree (BST), the left child of a node contains:",
        "options": [
            "A value greater than the parent node",
            "A value equal to the parent node",
            "A value less than the parent node",
            "A random value"
        ],
        "answerIndex": 2
    },
    {
        "question": "What is the maximum number of children a binary tree node can have?",
        "options": [
            "1",
            "2",
            "3",
            "Any number"
        ],
        "answerIndex": 1
    },
    {
        "question": "Which of the following is an application of graphs?",
        "options": [
            "Evaluating expressions",
            "Modeling flight paths and network topologies",
            "Implementing recursion",
            "Undoing operations in text editors"
        ],
        "answerIndex": 1
    },
    {
        "question": "Dijkstra\u2019s algorithm is used for:",
        "options": [
            "Finding the shortest path from a single source to all other vertices",
            "Detecting cycles in a graph",
            "Finding the minimum spanning tree",
            "Topological sorting"
        ],
        "answerIndex": 0
    },
    {
        "question": "Which of the following graph traversal methods uses a queue?",
        "options": [
            "Depth-First Search",
            "Breadth-First Search",
            "Dijkstra's Algorithm",
            "Kruskal's Algorithm"
        ],
        "answerIndex": 1
    },
    {
        "question": "Which data structure is best suited for implementing Dijkstra\u2019s algorithm efficiently?",
        "options": [
            "Stack",
            "Linked List",
            "Min-Priority Queue",
            "Array"
        ],
        "answerIndex": 2
    },
    {
        "question": "Which algorithm finds the minimum spanning tree?",
        "options": [
            "Dijkstra's algorithm",
            "Bellman-Ford algorithm",
            "Prim's algorithm",
            "Floyd-Warshall algorithm"
        ],
        "answerIndex": 2
    },
    {
        "question": "Which sorting algorithm has the worst-case time complexity of O(n\u00b2)?",
        "options": [
            "Merge Sort",
            "Heap Sort",
            "Quick Sort",
            "Radix Sort"
        ],
        "answerIndex": 2
    },
    {
        "question": "Which sorting algorithm is best suited for nearly sorted data?",
        "options": [
            "Merge Sort",
            "Quick Sort",
            "Insertion Sort",
            "Selection Sort"
        ],
        "answerIndex": 2
    },
    {
        "question": "Which hashing technique minimizes collisions by placing elements in the next available slot?",
        "options": [
            "Linear Probing",
            "Quadratic Probing",
            "Double Hashing",
            "Separate Chaining"
        ],
        "answerIndex": 0
    },
    {
        "question": "Which of the following collision resolution techniques uses linked lists?",
        "options": [
            "Separate Chaining",
            "Linear Probing",
            "Quadratic Probing",
            "Open Addressing"
        ],
        "answerIndex": 0
    },
    {
        "question": "Which sorting technique is not based on comparisons?",
        "options": [
            "Quick Sort",
            "Bubble Sort",
            "Merge Sort",
            "Radix Sort"
        ],
        "answerIndex": 3
    },
    {
        "question": "Which of the following is NOT a type of system call?",
        "options": [
            "Process control",
            "File management",
            "Device management",
            "Syntax analysis"
        ],
        "answerIndex": 3
    },
    {
        "question": "Which OS structure follows a strict hierarchical approach?",
        "options": [
            "Monolithic",
            "Layered",
            "Microkernel",
            "Modular"
        ],
        "answerIndex": 1
    },
    {
        "question": "What is the primary advantage of using a microkernel architecture?",
        "options": [
            "Higher speed due to less context switching",
            "Better security and stability because less code runs in kernel mode",
            "Easier to implement file systems",
            "Lower memory footprint for all processes"
        ],
        "answerIndex": 1
    },
    {
        "question": "Which component of the OS handles communication between user applications and hardware?",
        "options": [
            "Shell",
            "Kernel",
            "GUI",
            "Compiler"
        ],
        "answerIndex": 1
    },
    {
        "question": "Which system call is used to create a new process in Unix-based systems?",
        "options": [
            "create()",
            "new()",
            "fork()",
            "exec()"
        ],
        "answerIndex": 2
    },
    {
        "question": "Which of the following scheduling algorithms may cause starvation?",
        "options": [
            "Round Robin",
            "Priority Scheduling",
            "First-Come, First-Served",
            "Multilevel Feedback Queue"
        ],
        "answerIndex": 1
    },
    {
        "question": "The main reason for race conditions is:",
        "options": [
            "Lack of memory",
            "Concurrent access to shared resources without synchronization",
            "Too many processes in the ready queue",
            "CPU scheduling delays"
        ],
        "answerIndex": 1
    },
    {
        "question": "The critical section problem is a concern in:",
        "options": [
            "Single-threaded processes",
            "Multiprogramming and multiprocessing environments",
            "Network routing",
            "File storage"
        ],
        "answerIndex": 1
    },
    {
        "question": "Which of the following mechanisms is used to prevent race conditions?",
        "options": [
            "Virtual memory",
            "Semaphores",
            "Caching",
            "Context switching"
        ],
        "answerIndex": 1
    },
    {
        "question": "Which of the following is NOT a condition for deadlock?",
        "options": [
            "Mutual exclusion",
            "Hold and wait",
            "No preemption",
            "Circular waiting indefinitely without hold"
        ],
        "answerIndex": 3
    },
    {
        "question": "Which synchronization mechanism allows multiple readers but only one writer?",
        "options": [
            "Binary Semaphore",
            "Mutex Lock",
            "Reader-Writer Lock",
            "Condition Variable"
        ],
        "answerIndex": 2
    },
    {
        "question": "Which of the following is NOT a classical synchronization problem?",
        "options": [
            "Producer-Consumer problem",
            "Dining Philosophers problem",
            "Readers-Writers problem",
            "Travelling Salesman problem"
        ],
        "answerIndex": 3
    },
    {
        "question": "Which synchronization primitive allows busy-waiting?",
        "options": [
            "Spinlock",
            "Mutex",
            "Semaphore",
            "Monitor"
        ],
        "answerIndex": 0
    },
    {
        "question": "Peterson's solution is used for:",
        "options": [
            "Deadlock avoidance",
            "Memory management",
            "Two-process synchronization",
            "CPU scheduling"
        ],
        "answerIndex": 2
    },
    {
        "question": "A semaphore value of 0 means:",
        "options": [
            "The resource is available",
            "The resource is currently unavailable and no processes are waiting",
            "The resource is unavailable and processes may be waiting",
            "There is a deadlock"
        ],
        "answerIndex": 2
    },
    {
        "question": "Which algorithm is used for deadlock avoidance?",
        "options": [
            "Elevator Algorithm",
            "Round Robin",
            "Banker's Algorithm",
            "Ostrich Algorithm"
        ],
        "answerIndex": 2
    },
    {
        "question": "Which of the following is NOT a memory management technique?",
        "options": [
            "Paging",
            "Segmentation",
            "Swapping",
            "Spooling"
        ],
        "answerIndex": 3
    },
    {
        "question": "Fixed partitioning leads to:",
        "options": [
            "Internal fragmentation",
            "External fragmentation",
            "Both internal and external fragmentation",
            "No fragmentation"
        ],
        "answerIndex": 0
    },
    {
        "question": "Which memory allocation method gives the first available block that is big enough?",
        "options": [
            "Best fit",
            "Worst fit",
            "First fit",
            "Next fit"
        ],
        "answerIndex": 2
    },
    {
        "question": "What is the primary disadvantage of paging?",
        "options": [
            "It causes severe external fragmentation",
            "It requires special hardware support and causes internal fragmentation",
            "It cannot be used with virtual memory",
            "It limits the size of the logical address space"
        ],
        "answerIndex": 1
    },
    {
        "question": "A Language for which no DFA exist is a",
        "options": [
            "Regular Language",
            "Non-Regular Language",
            "Finite Language",
            "Context-Free Language that is also Regular"
        ],
        "answerIndex": 1
    },
    {
        "question": "A DFA cannot be represented in the following format",
        "options": [
            "Transition graph",
            "Transition table",
            "Regular expression",
            "Ambiguous Context-Free Grammar"
        ],
        "answerIndex": 3
    },
    {
        "question": "Consider a DFA with 5 states over an alphabet {0,1}. What is the maximum number of distinct strings of length 3 it can accept?",
        "options": [
            "3",
            "5",
            "8",
            "15"
        ],
        "answerIndex": 2
    },
    {
        "question": "How many minimum states are required to design a DFA that accepts all binary strings divisible by 3?",
        "options": [
            "2",
            "3",
            "4",
            "5"
        ],
        "answerIndex": 1
    },
    {
        "question": "For an NFA with \u03b5 transitions, which of the following is TRUE?",
        "options": [
            "It can accept more languages than a DFA",
            "It can change states without reading any input symbol",
            "It does not have a formal mathematical definition",
            "It is impossible to simulate on a computer"
        ],
        "answerIndex": 1
    },
    {
        "question": "Which of the following languages is accepted by some DFA?",
        "options": [
            "L = { a^n b^n | n \u2265 0 }",
            "L = { ww^R | w \u2208 (a,b)* }",
            "L = { a^n b^m | n,m \u2265 0 }",
            "L = { a^p | p is a prime }"
        ],
        "answerIndex": 2
    },
    {
        "question": "Which of the following languages is NOT regular?",
        "options": [
            "Strings with an even number of a's",
            "Strings containing the substring 'ab'",
            "Strings of the form a^n b^n for n > 0",
            "Strings that end with 'bb'"
        ],
        "answerIndex": 2
    },
    {
        "question": "Which of the following statements about the Pumping Lemma is correct?",
        "options": [
            "It can prove that a language is regular",
            "It can prove that a language is not regular",
            "It applies only to context-free languages",
            "It gives a method to construct a DFA"
        ],
        "answerIndex": 1
    },
    {
        "question": "Which of the following operations is NOT closed for regular languages?",
        "options": [
            "Intersection",
            "Complement",
            "Union",
            "None of the above (Regular languages are closed under all)"
        ],
        "answerIndex": 3
    },
    {
        "question": "Which of the following is NOT a functional unit of a computer?",
        "options": [
            "ALU",
            "Control Unit",
            "Memory Unit",
            "Network Unit"
        ],
        "answerIndex": 3
    },
    {
        "question": "During the fetch phase of the instruction cycle, the CPU fetches:",
        "options": [
            "Data from memory",
            "An instruction from memory",
            "Data from the I/O device",
            "The result from the ALU"
        ],
        "answerIndex": 1
    },
    {
        "question": "Which bus is bidirectional?",
        "options": [
            "Address bus",
            "Data bus",
            "Control bus",
            "Both Address and Control bus"
        ],
        "answerIndex": 1
    },
    {
        "question": "The process of executing instructions one after another is called:",
        "options": [
            "Parallel processing",
            "Pipelining",
            "Sequential execution",
            "Multithreading"
        ],
        "answerIndex": 2
    },
    {
        "question": "In immediate addressing mode, the operand is:",
        "options": [
            "In a register",
            "In memory",
            "Specified directly in the instruction itself",
            "In the accumulator"
        ],
        "answerIndex": 2
    },
    {
        "question": "The instruction cycle consists of:",
        "options": [
            "Fetch, Decode, Execute",
            "Read, Write, Execute",
            "Fetch, Execute, Save",
            "Decode, Fetch, Execute"
        ],
        "answerIndex": 0
    },
    {
        "question": "The register that holds the address of the next instruction to be executed is:",
        "options": [
            "Instruction Register (IR)",
            "Program Counter (PC)",
            "Memory Address Register (MAR)",
            "Accumulator"
        ],
        "answerIndex": 1
    },
    {
        "question": "What is the primary disadvantage of a single bus architecture in a computer system?",
        "options": [
            "High cost",
            "Complexity in wiring",
            "Bottleneck due to shared communication path",
            "Incompatibility with modern processors"
        ],
        "answerIndex": 2
    },
    {
        "question": "The multiple-bus architecture improves performance by:",
        "options": [
            "Reducing the cost of the system",
            "Allowing simultaneous data transfers between different components",
            "Simplifying the control logic",
            "Reducing the size of the CPU"
        ],
        "answerIndex": 1
    },
    {
        "question": "In a processor, which unit is responsible for controlling data flow?",
        "options": [
            "ALU",
            "Registers",
            "Control Unit",
            "Memory"
        ],
        "answerIndex": 2
    },
    {
        "question": "Which type of processor organization allows multiple instructions to execute in parallel?",
        "options": [
            "Single-cycle",
            "Multi-cycle",
            "Pipelined or Superscalar",
            "Hardwired"
        ],
        "answerIndex": 2
    },
    {
        "question": "In a multiple-bus system, the buses primarily help in:",
        "options": [
            "Storing more data",
            "Improving concurrency and data routing",
            "Providing power to the CPU",
            "Cooling the system"
        ],
        "answerIndex": 1
    },
    {
        "question": "What is the role of an accumulator in processor design?",
        "options": [
            "To count the number of instructions",
            "To hold intermediate arithmetic and logic results",
            "To manage the stack",
            "To fetch instructions"
        ],
        "answerIndex": 1
    },
    {
        "question": "In a multiple-bus system, how does the system handle simultaneous data transfers?",
        "options": [
            "By pausing the CPU",
            "Using dedicated buses for different types of data/control",
            "By dropping packets",
            "By increasing clock speed automatically"
        ],
        "answerIndex": 1
    },
    {
        "question": "Which of the following operations does NOT typically require an ALU computation?",
        "options": [
            "Addition",
            "Data transfer between registers",
            "Logical AND",
            "Bit shifting"
        ],
        "answerIndex": 1
    },
    {
        "question": "In a system with a single-bus architecture, how does the CPU ensure correct data transfer?",
        "options": [
            "By using multiple data lines",
            "Through arbitration and control signals",
            "By reading all devices at once",
            "By ignoring slow devices"
        ],
        "answerIndex": 1
    },
    {
        "question": "What is the purpose of a multiplexer in a logic circuit?",
        "options": [
            "To multiply two binary numbers",
            "To select one of many inputs and forward it to a single line",
            "To store data permanently",
            "To amplify the signal"
        ],
        "answerIndex": 1
    },
    {
        "question": "Which of the following is a universal logic gate?",
        "options": [
            "AND",
            "OR",
            "NAND",
            "XOR"
        ],
        "answerIndex": 2
    },
    {
        "question": "Which of the following is NOT a typical operation performed by an ALU?",
        "options": [
            "Addition",
            "Logic OR",
            "Instruction decoding",
            "Comparison"
        ],
        "answerIndex": 2
    },
    {
        "question": "Which of the following is a critical component of an ALU?",
        "options": [
            "Hard disk controller",
            "Adders and logic gates",
            "Program counter",
            "Interrupt vector table"
        ],
        "answerIndex": 1
    },
    {
        "question": "What is the significance of the zero flag in an ALU?",
        "options": [
            "It is set when an arithmetic operation results in zero",
            "It is set when there is an error",
            "It indicates a negative result",
            "It shows that the ALU is idle"
        ],
        "answerIndex": 0
    },
    {
        "question": "Which of the following is a common flag in a status register?",
        "options": [
            "Program counter flag",
            "Instruction flag",
            "Carry flag",
            "Data flag"
        ],
        "answerIndex": 2
    },
    {
        "question": "An ALU performs the operation A+B, where A = 0111 and B = 1011. What is the value of the carry flag?",
        "options": [
            "0",
            "1",
            "Undefined",
            "Depends on the zero flag"
        ],
        "answerIndex": 1
    },
    {
        "question": "What is the output of a 4-bit left shifter if the input is 0011 and it is shifted left by 2 bits?",
        "options": [
            "1100",
            "0000",
            "1111",
            "1001"
        ],
        "answerIndex": 0
    },
    {
        "question": "An ALU is designed to perform 8 operations. How many select lines are required?",
        "options": [
            "1",
            "2",
            "3",
            "4"
        ],
        "answerIndex": 2
    },
    {
        "question": "What is the output of a 3-input XOR gate if the inputs are A = 1, B = 1, and C = 0?",
        "options": [
            "0",
            "1",
            "-1",
            "Undefined"
        ],
        "answerIndex": 0
    },
    {
        "question": "What is the primary goal of pipelining in processors?",
        "options": [
            "To decrease the clock speed",
            "To execute multiple instructions concurrently to increase throughput",
            "To eliminate the need for cache memory",
            "To reduce the number of registers"
        ],
        "answerIndex": 1
    },
    {
        "question": "What is the speedup achieved by an n-stage pipeline over a non-pipelined processor?",
        "options": [
            "Exactly n times",
            "Ideally approaches n times, assuming no hazards",
            "n squared times",
            "log(n) times"
        ],
        "answerIndex": 1
    },
    {
        "question": "Which of the following is a disadvantage of pipelining?",
        "options": [
            "Increases execution time for a single instruction due to overhead",
            "Reduces throughput",
            "Wastes CPU registers",
            "Decreases clock frequency"
        ],
        "answerIndex": 0
    },
    {
        "question": "What is the main cause of pipeline hazards?",
        "options": [
            "Data dependencies, resource conflicts, and branch instructions",
            "Too much cache memory",
            "Slow hard drives",
            "Using RISC architecture"
        ],
        "answerIndex": 0
    },
    {
        "question": "What is the purpose of the \"pipeline register\" in a pipelined processor?",
        "options": [
            "To store the final output of the program",
            "To pass data and control signals between consecutive pipeline stages",
            "To hold the interrupt vectors",
            "To communicate with external devices"
        ],
        "answerIndex": 1
    },
    {
        "question": "What is the main cause of a control hazard in pipelining?",
        "options": [
            "Division by zero",
            "Branch instructions that alter the flow of execution",
            "Two instructions trying to use the ALU simultaneously",
            "Cache misses"
        ],
        "answerIndex": 1
    },
    {
        "question": "In a pipelined processor, what is the maximum number of instructions that can be in execution simultaneously in a 6-stage pipeline?",
        "options": [
            "1",
            "3",
            "6",
            "12"
        ],
        "answerIndex": 2
    },
    {
        "question": "What is the main disadvantage of increasing the number of pipeline stages?",
        "options": [
            "It decreases throughput",
            "It increases pipeline latency and overhead from pipeline registers",
            "It reduces the instruction set",
            "It makes the ALU slower"
        ],
        "answerIndex": 1
    },
    {
        "question": "What is the primary purpose of an I/O interface in a computer system?",
        "options": [
            "To execute programs",
            "To provide a standard connection between the CPU/memory and peripheral devices",
            "To increase cache size",
            "To act as a secondary storage"
        ],
        "answerIndex": 1
    },
    {
        "question": "Which of the following is a type of interrupt?",
        "options": [
            "Hardware, Software, and Exceptions",
            "ALU and Control",
            "Memory and Cache",
            "Read and Write"
        ],
        "answerIndex": 0
    },
    {
        "question": "What is the main disadvantage of using interrupts?",
        "options": [
            "They stop the CPU permanently",
            "They introduce context-switching overhead",
            "They are only used in older computers",
            "They consume disk space"
        ],
        "answerIndex": 1
    },
    {
        "question": "What is the main advantage of DMA over programmed I/O?",
        "options": [
            "DMA is slower but more secure",
            "DMA allows data transfer directly between memory and peripherals without CPU intervention",
            "DMA requires no hardware",
            "DMA only works with keyboards"
        ],
        "answerIndex": 1
    },
    {
        "question": "What is the main component used to implement hardwired control?",
        "options": [
            "A ROM chip",
            "Combinational logic gates and flip-flops",
            "A magnetic disk",
            "A compiler"
        ],
        "answerIndex": 1
    },
    {
        "question": "What is the role of the DMA controller?",
        "options": [
            "To fetch instructions from memory",
            "To manage direct data transfers between I/O devices and memory",
            "To perform arithmetic operations",
            "To handle network routing"
        ],
        "answerIndex": 1
    },
    {
        "question": "Which of the following is true about hardwired control units?",
        "options": [
            "They are slower than microprogrammed units",
            "They are highly flexible and easily updated",
            "They are faster but less flexible than microprogrammed units",
            "They use software to generate control signals"
        ],
        "answerIndex": 2
    },
    {
        "question": "What is the purpose of the interrupt mask register?",
        "options": [
            "To hide the interrupt vectors from the user",
            "To selectively enable or disable certain hardware interrupts",
            "To generate clock signals",
            "To store data during a cache miss"
        ],
        "answerIndex": 1
    },
    {
        "question": "Which of the following is a type of cache memory?",
        "options": [
            "L1, L2, L3 caches",
            "ROM and PROM",
            "Hard disk and SSD",
            "USB flash drive"
        ],
        "answerIndex": 0
    },
    {
        "question": "In direct mapping, how is a block of main memory mapped to the cache?",
        "options": [
            "It can be placed in any cache line",
            "It is mapped to exactly one specific cache line based on a hash",
            "It is randomly assigned",
            "It is placed in the least recently used line"
        ],
        "answerIndex": 1
    },
    {
        "question": "What is the main disadvantage of direct mapping?",
        "options": [
            "It is very slow to search",
            "High conflict miss rate if multiple accessed blocks map to the same line",
            "Requires complex replacement algorithms",
            "Needs huge tags"
        ],
        "answerIndex": 1
    },
    {
        "question": "In set-associative mapping, how is a block of main memory mapped to the cache?",
        "options": [
            "To exactly one line",
            "To any line within a specific set",
            "To any line in the cache",
            "To the main memory directly"
        ],
        "answerIndex": 1
    },
    {
        "question": "In fully associative mapping, how is a block of main memory mapped to the cache?",
        "options": [
            "To exactly one line",
            "To a specific set",
            "To any available line in the entire cache",
            "Only to the first line"
        ],
        "answerIndex": 2
    },
    {
        "question": "What is the purpose of the tag field in cache memory?",
        "options": [
            "To identify the processor core",
            "To distinguish between different memory blocks that map to the same cache line",
            "To store the actual data",
            "To count the number of hits"
        ],
        "answerIndex": 1
    },
    {
        "question": "What is the role of the index field in cache memory?",
        "options": [
            "To locate the specific set or line in the cache",
            "To locate the word within the block",
            "To identify the memory page",
            "To verify the checksum"
        ],
        "answerIndex": 0
    },
    {
        "question": "What is the purpose of the cache hit ratio?",
        "options": [
            "To measure the number of errors",
            "To evaluate the efficiency of the cache memory",
            "To calculate disk space",
            "To determine the clock speed"
        ],
        "answerIndex": 1
    },
    {
        "question": "Which of the following constraints ensures that a column cannot have NULL values?",
        "options": [
            "UNIQUE",
            "PRIMARY KEY",
            "NOT NULL",
            "Both B and C"
        ],
        "answerIndex": 3
    },
    {
        "question": "Which SQL command is used to remove a table from the database?",
        "options": [
            "DELETE TABLE",
            "DROP TABLE",
            "REMOVE TABLE",
            "TRUNCATE TABLE"
        ],
        "answerIndex": 1
    },
    {
        "question": "Which of the following is an example of a domain constraint?",
        "options": [
            "Checking if a foreign key matches a primary key",
            "Ensuring a variable matches its defined data type and format",
            "Ensuring no two rows are identical",
            "Enforcing referential integrity"
        ],
        "answerIndex": 1
    },
    {
        "question": "In an ER diagram, what does a double rectangle represent?",
        "options": [
            "Strong Entity",
            "Weak Entity",
            "Relationship",
            "Multivalued Attribute"
        ],
        "answerIndex": 1
    },
    {
        "question": "What is the output of the following SQL query? SELECT Department, COUNT(*) FROM Employee GROUP BY Department;",
        "options": [
            "The total number of employees in the company",
            "A list of all departments",
            "The number of employees in each department",
            "An error message"
        ],
        "answerIndex": 2
    },
    {
        "question": "Which of the following is true about assertions in SQL?",
        "options": [
            "They are used to create new tables",
            "They enforce rules that apply to multiple tables or complex conditions",
            "They are only used in MySQL",
            "They speed up queries"
        ],
        "answerIndex": 1
    },
    {
        "question": "Which of the following is a type of index?",
        "options": [
            "B-tree index",
            "Hash index",
            "Bitmap index",
            "All of the above"
        ],
        "answerIndex": 3
    },
    {
        "question": "Which normal form is achieved by eliminating transitive dependencies?",
        "options": [
            "First Normal Form (1NF)",
            "Second Normal Form (2NF)",
            "Third Normal Form (3NF)",
            "Boyce-Codd Normal Form (BCNF)"
        ],
        "answerIndex": 2
    },
    {
        "question": "Which SQL data type is used to store a fixed-length string?",
        "options": [
            "VARCHAR",
            "CHAR",
            "TEXT",
            "CLOB"
        ],
        "answerIndex": 1
    },
    {
        "question": "Which of the following is a step in finding the minimal cover of a set of functional dependencies?",
        "options": [
            "Ensure every dependency has a single attribute on its right side",
            "Remove redundant attributes from the left side of dependencies",
            "Remove redundant functional dependencies",
            "All of the above"
        ],
        "answerIndex": 3
    },
    {
        "question": "Which of the following is true about a table in 1NF?",
        "options": [
            "It has no transitive dependencies",
            "It has no partial dependencies",
            "All attributes contain atomic (indivisible) values",
            "It is automatically in BCNF"
        ],
        "answerIndex": 2
    },
    {
        "question": "Which of the following tables is not in 1NF?",
        "options": [
            "A table with composite primary keys",
            "A table where a column contains a list of phone numbers",
            "A table with null values",
            "A table with foreign keys"
        ],
        "answerIndex": 1
    },
    {
        "question": "Which of the following is a disadvantage of the Two-Phase Locking (2PL) protocol?",
        "options": [
            "It does not ensure serializability",
            "It can cause deadlocks",
            "It requires infinite memory",
            "It only allows read operations"
        ],
        "answerIndex": 1
    },
    {
        "question": "Which of the following is a concurrency control protocol?",
        "options": [
            "Timestamp Ordering",
            "Normalization",
            "Data Encryption",
            "Entity-Relationship mapping"
        ],
        "answerIndex": 0
    },
    {
        "question": "What is the primary goal of concurrency control in a database system?",
        "options": [
            "To increase data redundancy",
            "To ensure isolation and consistency when multiple transactions execute simultaneously",
            "To restrict users from accessing the database",
            "To compress the database files"
        ],
        "answerIndex": 1
    },
    {
        "question": "Which of the following is a state of a transaction in a database system?",
        "options": [
            "Active",
            "Partially committed",
            "Aborted",
            "All of the above"
        ],
        "answerIndex": 3
    },
    {
        "question": "Which of the following is a technique to prevent deadlocks in a database system?",
        "options": [
            "Wait-Die scheme",
            "Using only Shared Locks",
            "Ignoring locks entirely",
            "Disabling concurrent transactions"
        ],
        "answerIndex": 0
    },
    {
        "question": "Which of the following is a type of lock in a database system?",
        "options": [
            "Exclusive lock",
            "Shared lock",
            "Both Exclusive and Shared locks",
            "Primary lock"
        ],
        "answerIndex": 2
    },
    {
        "question": "Which of the following is true about the Two-Phase Locking (2PL) protocol?",
        "options": [
            "It guarantees conflict serializability",
            "It guarantees freedom from deadlocks",
            "It requires timestamps for all transactions",
            "It never blocks any transaction"
        ],
        "answerIndex": 0
    },
    {
        "question": "What is the main purpose of time complexity analysis of an algorithm?",
        "options": [
            "To predict the exact execution time in seconds",
            "To estimate how the execution time grows as the input size increases",
            "To determine the number of variables used",
            "To calculate the storage space needed"
        ],
        "answerIndex": 1
    },
    {
        "question": "Which asymptotic notation represents the upper bound of an algorithm?",
        "options": [
            "Big-O (O)",
            "Big-Omega (\u03a9)",
            "Theta (\u0398)",
            "Little-omega (\u03c9)"
        ],
        "answerIndex": 0
    },
    {
        "question": "Sparse matrix is a matrix in which",
        "options": [
            "Most elements are non-zero",
            "Most elements are zero",
            "All elements are zero",
            "All elements are ones"
        ],
        "answerIndex": 1
    },
    {
        "question": "Which data structure follows LIFO principle?",
        "options": [
            "Queue",
            "Tree",
            "Stack",
            "Graph"
        ],
        "answerIndex": 2
    },
    {
        "question": "Which operation is used to insert an element into a stack?",
        "options": [
            "Pop",
            "Push",
            "Enqueue",
            "Insert"
        ],
        "answerIndex": 1
    },
    {
        "question": "Which linked list allows traversal in both directions?",
        "options": [
            "Singly Linked List",
            "Circular Linked List",
            "Doubly Linked List",
            "Multi Linked List"
        ],
        "answerIndex": 2
    },
    {
        "question": "In a circular linked list, the last node points to",
        "options": [
            "NULL",
            "The second node",
            "The first node (head)",
            "The previous node"
        ],
        "answerIndex": 2
    },
    {
        "question": "Which traversal of a binary tree visits root first?",
        "options": [
            "Inorder",
            "Postorder",
            "Preorder",
            "Level-order"
        ],
        "answerIndex": 2
    },
    {
        "question": "Binary Search Tree property states",
        "options": [
            "Left child > Parent > Right child",
            "Left child < Parent < Right child",
            "Parent is always the largest element",
            "All children must be equal to parent"
        ],
        "answerIndex": 1
    },
    {
        "question": "Which data structure is best for BFS traversal?",
        "options": [
            "Stack",
            "Queue",
            "Priority Queue",
            "Linked List"
        ],
        "answerIndex": 1
    },
    {
        "question": "Graphs are commonly used to represent",
        "options": [
            "Sequential data",
            "Hierarchical relationships only",
            "Networks and paths",
            "Mathematical equations"
        ],
        "answerIndex": 2
    },
    {
        "question": "Which application uses shortest path algorithms?",
        "options": [
            "GPS Navigation Systems",
            "Word processors",
            "Database sorting",
            "Image editing"
        ],
        "answerIndex": 0
    },
    {
        "question": "Social networks are modeled using",
        "options": [
            "Stacks",
            "Queues",
            "Graphs",
            "Binary Trees"
        ],
        "answerIndex": 2
    },
    {
        "question": "DFS uses which underlying principle?",
        "options": [
            "FIFO",
            "LIFO",
            "Priority Ordering",
            "Random Access"
        ],
        "answerIndex": 1
    },
    {
        "question": "Which graph traversal is better for finding shortest path in unweighted graph?",
        "options": [
            "DFS",
            "BFS",
            "Inorder Traversal",
            "Preorder Traversal"
        ],
        "answerIndex": 1
    },
    {
        "question": "Which sorting algorithm has best average case complexity O(n log n)?",
        "options": [
            "Bubble Sort",
            "Merge Sort",
            "Insertion Sort",
            "Selection Sort"
        ],
        "answerIndex": 1
    },
    {
        "question": "Hashing technique is mainly used for",
        "options": [
            "Sorting data",
            "Fast data retrieval",
            "Compressing data",
            "Encrypting data"
        ],
        "answerIndex": 1
    },
    {
        "question": "Collision in hashing occurs when",
        "options": [
            "Two keys hash to the same index",
            "The hash table is full",
            "The hash function fails to return a value",
            "Keys are not numeric"
        ],
        "answerIndex": 0
    },
    {
        "question": "Which is a collision resolution technique?",
        "options": [
            "Linear Probing",
            "Bubble Sort",
            "Binary Search",
            "Depth First Search"
        ],
        "answerIndex": 0
    },
    {
        "question": "Open addressing is used in",
        "options": [
            "Trees",
            "Hashing",
            "Linked Lists",
            "Graphs"
        ],
        "answerIndex": 1
    },
    {
        "question": "Which of the following is NOT a function of a DBMS?",
        "options": [
            "Data Storage",
            "Hardware rendering",
            "Concurrency Control",
            "Data Recovery"
        ],
        "answerIndex": 1
    },
    {
        "question": "In three-schema architecture, logical data independence means",
        "options": [
            "Ability to change the internal schema without changing the conceptual schema",
            "Ability to change the conceptual schema without changing the external schema",
            "Ability to change hardware without changing software",
            "Ability to move database to a new server"
        ],
        "answerIndex": 1
    },
    {
        "question": "Which ER constraint specifies the number of entities participating in a relationship?",
        "options": [
            "Domain constraint",
            "Cardinality ratio",
            "Key constraint",
            "Referential integrity"
        ],
        "answerIndex": 1
    },
    {
        "question": "A weak entity set is identified using",
        "options": [
            "Its own primary key",
            "A foreign key from a completely unrelated table",
            "Its partial key and the primary key of the identifying strong entity",
            "A superkey"
        ],
        "answerIndex": 2
    },
    {
        "question": "Which SQL clause is applied after GROUP BY but before ORDER BY?",
        "options": [
            "WHERE",
            "HAVING",
            "SELECT",
            "FROM"
        ],
        "answerIndex": 1
    },
    {
        "question": "Hash indexing is inefficient for",
        "options": [
            "Exact match queries",
            "Equality queries",
            "Range queries",
            "Finding unique records"
        ],
        "answerIndex": 2
    },
    {
        "question": "A relation is in 2NF if it is in 1NF and",
        "options": [
            "Has no transitive dependencies",
            "Has no partial dependencies",
            "Has no multivalued attributes",
            "Every determinant is a candidate key"
        ],
        "answerIndex": 1
    },
    {
        "question": "Which index supports ordered traversal of records?",
        "options": [
            "Hash index",
            "B+ tree index",
            "Bitmap index",
            "Inverted index"
        ],
        "answerIndex": 1
    },
    {
        "question": "If X \u2192 Y and Y \u2192 Z, then X \u2192 Z is called",
        "options": [
            "Reflexivity rule",
            "Augmentation rule",
            "Transitivity rule",
            "Decomposition rule"
        ],
        "answerIndex": 2
    },
    {
        "question": "Which normal form guarantees lossless decomposition based only on FDs?",
        "options": [
            "1NF",
            "2NF",
            "BCNF",
            "3NF"
        ],
        "answerIndex": 3
    },
    {
        "question": "Minimal cover of a set of FDs has",
        "options": [
            "No redundant dependencies",
            "No dependencies at all",
            "Multiple attributes on the right side",
            "Only trivial dependencies"
        ],
        "answerIndex": 0
    },
    {
        "question": "A relation in BCNF may still have",
        "options": [
            "Partial dependencies",
            "Transitive dependencies",
            "Multivalued dependencies",
            "No dependencies at all"
        ],
        "answerIndex": 2
    },
    {
        "question": "Which property ensures database consistency after transaction completion?",
        "options": [
            "Atomicity",
            "Consistency",
            "Isolation",
            "Durability"
        ],
        "answerIndex": 1
    },
    {
        "question": "A schedule is conflict serializable if",
        "options": [
            "Its precedence graph has a cycle",
            "Its precedence graph has no cycles",
            "It has dirty reads",
            "It is not recoverable"
        ],
        "answerIndex": 1
    },
    {
        "question": "Dirty read problem occurs when",
        "options": [
            "A transaction reads uncommitted data of another transaction",
            "A transaction writes to the database",
            "Two transactions read the same data",
            "A transaction commits successfully"
        ],
        "answerIndex": 0
    },
    {
        "question": "Which recovery method does NOT require logging?",
        "options": [
            "Deferred update",
            "Immediate update",
            "Shadow paging",
            "ARIES"
        ],
        "answerIndex": 2
    },
    {
        "question": "Two-phase locking protocol has which phases?",
        "options": [
            "Read phase and Write phase",
            "Growing phase and Shrinking phase",
            "Lock phase and Commit phase",
            "Acquire phase and Wait phase"
        ],
        "answerIndex": 1
    },
    {
        "question": "Strict 2PL avoids",
        "options": [
            "Deadlocks",
            "Cascading rollbacks",
            "Starvation",
            "Concurrency"
        ],
        "answerIndex": 1
    },
    {
        "question": "Which protocol guarantees conflict serializability?",
        "options": [
            "Two-Phase Locking (2PL)",
            "Dirty Reads",
            "Uncommitted Reads",
            "Shadow Paging"
        ],
        "answerIndex": 0
    },
    {
        "question": "Checkpointing mainly reduces",
        "options": [
            "The number of transactions",
            "The amount of log to be scanned during recovery",
            "Database size",
            "CPU usage"
        ],
        "answerIndex": 1
    },
    {
        "question": "Definition of a language L with alphabet {a} is given as following. L={a^nk | k>0, and n is a positive integer constant}. What is the minimum number of states needed in DFA to recognize L?",
        "options": [
            "n",
            "n+1",
            "2n",
            "n-1"
        ],
        "answerIndex": 0
    },
    {
        "question": "Which one of the following languages over the alphabet {0,1} is described by the regular expression: (0+1)*0(0+1)*0(0+1)* ?",
        "options": [
            "Strings with at most two 0's",
            "Strings with exactly two 0's",
            "Strings with at least two 0's",
            "Strings with no 0's"
        ],
        "answerIndex": 2
    },
    {
        "question": "Which of the following page replacement algorithms suffers from Belady\u2019s Anomaly?",
        "options": [
            "Optimal",
            "LRU",
            "FIFO",
            "MRU"
        ],
        "answerIndex": 2
    },
    {
        "question": "A process refers to 5 pages, A, B, C, D, E in the order : A, B, C, D, A, B, E, A, B, C, D, E. If the page replacement algorithm is FIFO, the number of page transfers with an empty internal store of 3 frames is?",
        "options": [
            "7",
            "8",
            "9",
            "10"
        ],
        "answerIndex": 2
    },
    {
        "question": "A process refers to 5 pages, A, B, C, D, E in the order : A, B, C, D, A, B, E, A, B, C, D, E. If the page replacement algorithm is FIFO, the number of page frames is increased to 4, then the number of page transfers is?",
        "options": [
            "9",
            "10",
            "11",
            "12"
        ],
        "answerIndex": 1
    },
    {
        "question": "A virtual memory system uses First In First Out (FIFO) page replacement policy and allocates a fixed number of frames to a process. Consider the following statements. P : Increasing the number of page frames allocated to a process sometimes increases the page fault rate. Q : Some programs do not exhibit locality of reference. Which of the following is TRUE?",
        "options": [
            "Only P is TRUE",
            "Only Q is TRUE",
            "Both P and Q are TRUE",
            "Neither P nor Q is TRUE"
        ],
        "answerIndex": 2
    },
    {
        "question": "Which of the following is True for Shared Memory and message passing interprocess communication?",
        "options": [
            "Message passing is faster than shared memory",
            "Shared memory avoids conflicts natively",
            "Shared memory can be faster than message passing, since message-passing systems are typically implemented using system calls",
            "Message passing cannot be used in distributed systems"
        ],
        "answerIndex": 2
    },
    {
        "question": "Which of the following are TRUE for direct communication?",
        "options": [
            "A link is established automatically between every pair of processes that want to communicate",
            "A link can be associated with multiple pairs of processes",
            "A pair of processes can have multiple links between them",
            "Communication relies exclusively on mailboxes"
        ],
        "answerIndex": 0
    },
    {
        "question": "In indirect communication between processes P and Q",
        "options": [
            "They communicate directly without kernel intervention",
            "They communicate via a shared mailbox or port",
            "They must be on the same computer",
            "They must run simultaneously in strict lockstep"
        ],
        "answerIndex": 1
    },
    {
        "question": "In the Zero capacity queue",
        "options": [
            "The queue can hold an infinite number of messages",
            "The sender blocks until the receiver receives the message (rendezvous)",
            "The sender never blocks",
            "The receiver never blocks"
        ],
        "answerIndex": 1
    },
    {
        "question": "Select the correct statements regarding mutex lock to prevent race condition. 1. a process must acquire the lock before entering a critical section; 3. it releases the lock when it exits the critical section",
        "options": [
            "Only 1 is correct",
            "Only 3 is correct",
            "Both 1 and 3 are correct",
            "Neither is correct"
        ],
        "answerIndex": 2
    },
    {
        "question": "Indefinite blocking may occur if we remove processes from the list associated with a semaphore in ________ order.",
        "options": [
            "FIFO",
            "LIFO",
            "Priority",
            "Random"
        ],
        "answerIndex": 1
    },
    {
        "question": "In Priority Inversion Which of following Stands TRUE:",
        "options": [
            "A lower priority process blocks a higher priority process",
            "A higher priority process yields to a lower priority process",
            "Priorities are constantly swapped by the OS",
            "Deadlock is guaranteed"
        ],
        "answerIndex": 0
    },
    {
        "question": "A set {P0, P1, ..., Pn} of waiting processes must exist such that P0 is waiting for a resource held by P1, P1 is waiting for a resource held by P2, ..., Pn\u22121 is waiting for a resource held by Pn, and Pn is waiting for a resource held by P0.This condition for deadlock is refered to as",
        "options": [
            "Mutual Exclusion",
            "Hold and Wait",
            "No Preemption",
            "Circular Wait"
        ],
        "answerIndex": 3
    },
    {
        "question": "Which of the following statements is TRUE for dealing with the deadlock problem",
        "options": [
            "We can use a protocol to prevent or avoid deadlocks",
            "We can allow the system to enter a deadlocked state, detect it, and recover",
            "We can ignore the problem altogether (Ostrich algorithm)",
            "All of the above"
        ],
        "answerIndex": 3
    },
    {
        "question": "A system has 12 magnetic tape drives and 3 processes : P0, P1, and P2. Process P0 requires 10 tape drives, P1 requires 4 and P2 requires 9 tape drives. Currently allocated: P0(5), P1(2), P2(2).",
        "options": [
            "The system is in a safe state",
            "The system is in an unsafe state",
            "Deadlock has already occurred",
            "Process P0 will finish first"
        ],
        "answerIndex": 0
    },
    {
        "question": "A laptop uses 46\u2013bit virtual address, 32\u2013bit physical address, and a three\u2013level paged page table organization. The PTE is thirty two bits in size. What is the size of a page in KB during this computer?",
        "options": [
            "4 KB",
            "8 KB",
            "16 KB",
            "32 KB"
        ],
        "answerIndex": 1
    },
    {
        "question": "A system uses first in first out policy for page replacement. It has four page frames with no pages loaded to start with. The system initially accesses a hundred distinct pages in some order and then wants to access 100 pages in reverse order. What number of page faults can occur?",
        "options": [
            "100",
            "196",
            "200",
            "104"
        ],
        "answerIndex": 1
    },
    {
        "question": "Assume the virtual page reference string 1, 2, 3, 2, 4, 1, 3, 2, 4, 1 On a requirement paged memory board system running on computer system that main memory size of three pages frames that are empty initially. Let LRU, first in first out and optimal algorithm denote the quantity of page faults.",
        "options": [
            "FIFO has fewer faults than LRU",
            "LRU and FIFO have the same number of faults",
            "Optimal algorithm has the most faults",
            "LRU has more faults than optimal"
        ],
        "answerIndex": 3
    },
    {
        "question": "Which of the subsequent needs a tool driver?",
        "options": [
            "Disk",
            "Cache",
            "Main memory",
            "CPU Registers"
        ],
        "answerIndex": 0
    },
    {
        "question": "The circuit used to store one bit of data is known as",
        "options": [
            "Register",
            "Encoder",
            "Flip-flop",
            "Decoder"
        ],
        "answerIndex": 2
    },
    {
        "question": "The amount of time required to read a block of data from a disk into memory is composed of seek time, rotational latency, and transfer time. Rotational latency refers to",
        "options": [
            "The time it takes for the read/write head to move to the correct track",
            "The time it takes for the desired sector to rotate under the read/write head",
            "The time taken to transfer data",
            "The time it takes to process the data in CPU"
        ],
        "answerIndex": 1
    },
    {
        "question": "(2FAOC) 16 is equivalent to",
        "options": [
            "Binary (0010 1111 1010 0000 1100) 2",
            "Binary (0010 1111 1010 1100) 2",
            "Octal (137214) 8",
            "Decimal 195084"
        ],
        "answerIndex": 0
    },
    {
        "question": "Which of the following is not a weighted code?",
        "options": [
            "Decimal Number system",
            "Excess-3 code",
            "Binary number system",
            "BCD code"
        ],
        "answerIndex": 1
    },
    {
        "question": "A Stack-organised Computer uses instruction of",
        "options": [
            "Zero address",
            "One address",
            "Two address",
            "Three address"
        ],
        "answerIndex": 0
    },
    {
        "question": "If the main memory is of 8K bytes and the cache memory is of 2K words. It uses associative mapping. Then each word of cache memory shall be",
        "options": [
            "8 bits",
            "16 bits",
            "32 bits",
            "64 bits"
        ],
        "answerIndex": 1
    },
    {
        "question": "An n-bit microprocessor has",
        "options": [
            "n-bit instruction register",
            "n-bit address bus",
            "n-bit data bus",
            "n-bit ALU"
        ],
        "answerIndex": 2
    },
    {
        "question": "When CPU is executing a Program that is part of the Operating System, it is said to be in",
        "options": [
            "User mode",
            "Kernel mode (Supervisor mode)",
            "Halted mode",
            "Interrupt mode"
        ],
        "answerIndex": 1
    },
    {
        "question": "What is the value of n in multiplication of 110* 1000?",
        "options": [
            "3",
            "4",
            "5",
            "6"
        ],
        "answerIndex": 1
    },
    {
        "question": "If the radix point (binary point) is fixed and assumed to be to on the right of the right most digit, the representation of such number is called",
        "options": [
            "Floating point integer",
            "Fixed point integer",
            "Signed integer",
            "Unsigned integer"
        ],
        "answerIndex": 1
    },
    {
        "question": "In Reverse Polish notation, expression A*B+C*D is written as",
        "options": [
            "AB*CD*+",
            "A*B+C*D",
            "+*AB*CD",
            "ABCD*+*"
        ],
        "answerIndex": 0
    },
    {
        "question": "If the multiplicand B is 10010 and the multiplier Q is 10110, then how many add operations are performed in multiplication process to reach final product?",
        "options": [
            "2",
            "3",
            "4",
            "5"
        ],
        "answerIndex": 1
    },
    {
        "question": "If B has multiplicand, Q has multiplier and A register is used to store intermediate addition, then final product of multiplication will be stored in _______ as per standard multiplication algorithm.",
        "options": [
            "A register only",
            "Q register only",
            "Combined A and Q registers",
            "B register"
        ],
        "answerIndex": 2
    },
    {
        "question": "If QR (Multiplier) is 10-bit signed-2's complement number, then value of SC at initial phase of booth multiplication process?",
        "options": [
            "8",
            "9",
            "10",
            "11"
        ],
        "answerIndex": 2
    },
    {
        "question": "For what value of Qn Qn+1, addition of AC & BR is performed in booth multiplication algorithm?",
        "options": [
            "00",
            "01",
            "10",
            "11"
        ],
        "answerIndex": 1
    },
    {
        "question": "Which one of the following facilitates transfer of bulk data from hard disk to main memory with the highest throughput?",
        "options": [
            "Programmed I/O",
            "Interrupt-driven I/O",
            "DMA (Direct Memory Access)",
            "Memory mapped I/O"
        ],
        "answerIndex": 2
    },
    {
        "question": "Which one of these will be handled at the highest priority?",
        "options": [
            "Keyboard interrupt",
            "Disk interrupt",
            "Hardware failure (Power failure)",
            "Network packet received"
        ],
        "answerIndex": 2
    },
    {
        "question": "What does the hardwired control generator consist of?",
        "options": [
            "A microprogram memory",
            "Logic gates, flip flops, and decoders",
            "A ROM chip",
            "An arithmetic unit"
        ],
        "answerIndex": 1
    },
    {
        "question": "If two devices A and B contesting for the BUS have ID\u2019s 5 and 6 respectively, which device gets the BUS based on the Distributed arbitration?",
        "options": [
            "Device A",
            "Device B",
            "Both simultaneously",
            "Neither"
        ],
        "answerIndex": 1
    },
    {
        "question": "Cache Memory is implemented using the DRAM chips.",
        "options": [
            "True",
            "False",
            "Only in modern systems",
            "It is implemented using magnetic disks"
        ],
        "answerIndex": 1
    },
    {
        "question": "The main memory of a computer has 2 cm blocks while the cache has 2c blocks. If the cache uses the set associative mapping scheme with 2 blocks per set, then block k of the main memory maps to the set-",
        "options": [
            "k mod 2^c",
            "k mod 2^(c-1)",
            "k mod 2",
            "(k mod 2^c) - 1"
        ],
        "answerIndex": 1
    },
    {
        "question": "In a k-way set associative cache, the cache is divided into v sets, each of which consists of k lines. The main memory block numbered \u2018j\u2019 must be mapped to any one of the cache lines from-",
        "options": [
            "Set j mod v",
            "Set j mod k",
            "Set k mod v",
            "Set v mod j"
        ],
        "answerIndex": 0
    },
    {
        "question": "Given the basic ER and relational models, which of the following is INCORRECT?",
        "options": [
            "An attributes of an entity can have more that one value",
            "An attribute of an entity can be composite",
            "In a row of a relational table, an attribute can have more than one value",
            "A row in a relational table represents an entity or relationship"
        ],
        "answerIndex": 2
    },
    {
        "question": "Given the basic ER and relational models, which of the following is CORRECT?",
        "options": [
            "In a row of a relational table, an attribute can have more than one value",
            "An attribute of an entity cannot be composite",
            "In a row of a relational table, an attribute can have exactly one value or a NULL value",
            "ER model cannot be mapped to Relational model"
        ],
        "answerIndex": 2
    },
    {
        "question": "Which of the following is not an example of DBMS?",
        "options": [
            "MySQL",
            "Oracle",
            "Microsoft Word",
            "PostgreSQL"
        ],
        "answerIndex": 2
    },
    {
        "question": "Which of the following is not a function of the database?",
        "options": [
            "Managing stored data",
            "Manipulating data",
            "Security for stored data",
            "Analysing C++ code"
        ],
        "answerIndex": 3
    },
    {
        "question": "Which of the following statements are TRUE about an SQL query?",
        "options": [
            "An SQL query can contain a HAVING clause even if it does not have a GROUP BY clause",
            "An SQL query can contain a HAVING clause only if it has a GROUP BY clause",
            "All attributes used in the GROUP BY clause must appear in the SELECT clause",
            "Not all attributes used in the GROUP BY clause need to appear in the SELECT clause"
        ],
        "answerIndex": 3
    },
    {
        "question": "SELECT studname FROM college WHERE marks > SOME (SELECT marks FROM student WHERE SECTION = 'c');",
        "options": [
            "The query gives all the studnames for which marks are greater than all the students in section c",
            "The query gives all the studnames for which the marks are greater than at least one student in section c",
            "The query gives all the studnames for which the marks are less than all the students in section c",
            "The query is syntactically incorrect"
        ],
        "answerIndex": 1
    },
    {
        "question": "Choose the correct option regarding the following query: WITH max_marks (VALUE) AS(SELECT MAX (marks)FROM student) SELECT studentID FROM student,max_marks WHERE student.marks = max_marks.value;",
        "options": [
            "The query is syntactically wrong",
            "The query gives the studentID of the student with the maximum marks",
            "The query gives the maximum marks amongst all the students",
            "The query gives all the studentID values except the student with the maximum marks"
        ],
        "answerIndex": 1
    },
    {
        "question": "The relation employee(ID,name,street,Credit,street,city,salary) is decomposed into employee1 (ID, name) and employee2 (name, street, city, salary). This type of decomposition is called",
        "options": [
            "Lossless-join decomposition",
            "Lossy-join decomposition",
            "Dependency-preserving decomposition",
            "Transitive decomposition"
        ],
        "answerIndex": 1
    },
    {
        "question": "Inst_dept (ID, name, salary, dept name, building, budget) is decomposed into instructor (ID, name, dept name, salary) and department (dept name, building, budget). This comes under",
        "options": [
            "Lossy-join decomposition",
            "Lossless-join decomposition",
            "Denormalization",
            "Domain key normal form"
        ],
        "answerIndex": 1
    },
    {
        "question": "Consider a relation R(A,B,C,D,E) with the following functional dependencies: ABC -> DE and D -> AB. The number of superkeys of R is:",
        "options": [
            "2",
            "3",
            "8",
            "12"
        ],
        "answerIndex": 1
    },
    {
        "question": "Suppose we wish to find the ID\u2019s of the employees that are managed by people who are managed by the employee with ID 123. Here are two possible queries: I1.SELECT ee.empID FROM Emps ee, Emps ff WHERE ee.mgrID = ff.empID AND ff.mgrID = 123; I2.SELECT empID FROM Emps WHERE mgrID IN (SELECT empID FROM Emps WHERE mgrID = 123); Which, if any, of the two queries above will correctly (in SQL2) get the desired set of employee ID\u2019s?",
        "options": [
            "Both I1 and I2",
            "Only I1",
            "Only I2",
            "Neither I1 nor I2"
        ],
        "answerIndex": 0
    },
    {
        "question": "Consider the following four schedules due to three transactions (indicated by the subscript) using read and write on a data item x, denoted by r(x) and w(x) respectively. Which one of them is conflict serializable.",
        "options": [
            "r1(x); r2(x); w1(x); r3(x); w2(x)",
            "r2(x); r1(x); w2(x); r3(x); w1(x)",
            "r3(x); r2(x); r1(x); w2(x); w1(x)",
            "r1(x); r2(x); r3(x); w1(x); w2(x)"
        ],
        "answerIndex": 2
    },
    {
        "question": "Consider the following schedule S of transactions T1, T2, T3, T4 :",
        "options": [
            "It is conflict serializable",
            "It is view serializable but not conflict serializable",
            "It is recoverable",
            "It is not serializable"
        ],
        "answerIndex": 0
    },
    {
        "question": "Consider the transactions T1, T2, and T3 and the schedules S1 and S2 given below. Which one of the following statements about the schedules is TRUE?",
        "options": [
            "Only S1 is conflict-serializable",
            "Only S2 is conflict-serializable",
            "Both S1 and S2 are conflict-serializable",
            "Neither S1 nor S2 are conflict-serializable"
        ],
        "answerIndex": 2
    },
    {
        "question": "Consider the following two phase locking protocol. Suppose a transaction T accesses (for read or write operations), a certain set of objects {O1,...,Ok}. This is done in the following manner: Step 1. T acquires exclusive locks to O1, . . . , Ok in increasing order of their addresses. Step 2. The required operations are performed. Step 3. All locks are released. This protocol will",
        "options": [
            "Ensure conflict serializability but may lead to deadlocks",
            "Ensure freedom from deadlocks but may violate serializability",
            "Ensure both conflict serializability and freedom from deadlocks",
            "Neither ensure serializability nor avoid deadlocks"
        ],
        "answerIndex": 2
    },
    {
        "question": "R-timestamp(Q) denotes?",
        "options": [
            "The largest timestamp of any transaction that executed write(Q) successfully",
            "The largest timestamp of any transaction that executed read(Q) successfully",
            "The creation time of the database object Q",
            "The time when the most recent deadlock occurred"
        ],
        "answerIndex": 1
    },
    {
        "question": "The number of different locks used in multi-version two phase locking, is equal to",
        "options": [
            "1",
            "2",
            "3",
            "4"
        ],
        "answerIndex": 2
    },
    {
        "question": "Which locking protocol ensures that a transaction obtains all the locks it needs at the beginning and releases them all at the end?",
        "options": [
            "Two-Phase Locking (2PL)",
            "Strict Two-Phase Locking",
            "Conservative Two-Phase Locking",
            "Timestamp ordering"
        ],
        "answerIndex": 2
    },
    {
        "question": "Checkpoints are a part of",
        "options": [
            "Concurrency control measures",
            "Database recovery measures",
            "Security measures",
            "Integrity measures"
        ],
        "answerIndex": 1
    },
    {
        "question": "What is the space complexity of a recursive algorithm with a depth of 'd'?",
        "options": [
            "O(1)",
            "O(d)",
            "O(log d)",
            "O(d^2)"
        ],
        "answerIndex": 1
    },
    {
        "question": "What is the time complexity of inserting an element at the end of a singly linked list?",
        "options": [
            "O(1) if there is no tail pointer",
            "O(n) if there is no tail pointer",
            "O(log n)",
            "O(n^2)"
        ],
        "answerIndex": 1
    },
    {
        "question": "What is the time complexity of the linear search algorithm?",
        "options": [
            "O(1)",
            "O(log n)",
            "O(n)",
            "O(n^2)"
        ],
        "answerIndex": 2
    },
    {
        "question": "What is the time complexity of finding an element in a binary search tree?",
        "options": [
            "O(1)",
            "O(log n) on average, O(n) worst case",
            "O(n log n)",
            "O(n^2)"
        ],
        "answerIndex": 1
    },
    {
        "question": "What is the time complexity of inserting a node at the beginning of a singly linked list",
        "options": [
            "O(1)",
            "O(n)",
            "O(log n)",
            "O(n log n)"
        ],
        "answerIndex": 0
    },
    {
        "question": "In a doubly linked list, how many pointers does each node contain",
        "options": [
            "1",
            "2",
            "3",
            "4"
        ],
        "answerIndex": 1
    },
    {
        "question": "In a binary tree representation using an array, the left child of a node at index 'i' is located at which index",
        "options": [
            "i + 1",
            "i * 2",
            "2i + 1",
            "2i + 2"
        ],
        "answerIndex": 2
    },
    {
        "question": "What is the time complexity of breadth-first search (BFS) on a graph with 'V' vertices and 'E' edges",
        "options": [
            "O(V)",
            "O(E)",
            "O(V + E)",
            "O(V * E)"
        ],
        "answerIndex": 2
    },
    {
        "question": "Which graph traversal algorithm guarantees to visit every node in the graph exactly once",
        "options": [
            "DFS",
            "BFS",
            "Both DFS and BFS",
            "Neither DFS nor BFS"
        ],
        "answerIndex": 2
    },
    {
        "question": "Which of the following graph algorithms is used to find strongly connected components?",
        "options": [
            "Dijkstra's Algorithm",
            "Kruskal's Algorithm",
            "Tarjan's Algorithm",
            "Floyd-Warshall Algorithm"
        ],
        "answerIndex": 2
    },
    {
        "question": "Which data structure is NOT typically used to represent a graph",
        "options": [
            "Adjacency Matrix",
            "Adjacency List",
            "Edge List",
            "Stack"
        ],
        "answerIndex": 3
    },
    {
        "question": "Which algorithm can be used to find the shortest path in a graph with negative edge weights",
        "options": [
            "Dijkstra's Algorithm",
            "Bellman-Ford Algorithm",
            "Prim's Algorithm",
            "Kruskal's Algorithm"
        ],
        "answerIndex": 1
    },
    {
        "question": "Which sorting algorithm exhibits a worst-case time complexity of O(n^2)",
        "options": [
            "Merge Sort",
            "Heap Sort",
            "Quick Sort",
            "Radix Sort"
        ],
        "answerIndex": 2
    },
    {
        "question": "Which sorting algorithm always requires more than O(n log n) time to sort a list of elements",
        "options": [
            "Merge Sort",
            "Heap Sort",
            "Bubble Sort",
            "Quick Sort"
        ],
        "answerIndex": 2
    },
    {
        "question": "Which of the following is NOT a characteristic of a good hash function",
        "options": [
            "It computes efficiently",
            "It uniformly distributes keys",
            "It prevents collisions entirely",
            "It minimizes collisions"
        ],
        "answerIndex": 2
    },
    {
        "question": "Which collision resolution technique involves rehashing with a different hash function when a collision occurs",
        "options": [
            "Linear Probing",
            "Quadratic Probing",
            "Double Hashing",
            "Separate Chaining"
        ],
        "answerIndex": 2
    },
    {
        "question": "Which sorting algorithm has the worst-case time complexity of O(n^2) but is still preferred for small datasets due to its simplicity",
        "options": [
            "Merge Sort",
            "Heap Sort",
            "Insertion Sort",
            "Quick Sort"
        ],
        "answerIndex": 2
    },
    {
        "question": "Which collision resolution technique allows the load factor to exceed 1 without performance degradation",
        "options": [
            "Linear Probing",
            "Quadratic Probing",
            "Double Hashing",
            "Separate Chaining"
        ],
        "answerIndex": 3
    },
    {
        "question": "In which sorting technique is the best-case time complexity also O(n log n)",
        "options": [
            "Quick Sort",
            "Insertion Sort",
            "Merge Sort",
            "Bubble Sort"
        ],
        "answerIndex": 2
    },
    {
        "question": "In linear probing, when a collision occurs, how is the next available slot searched",
        "options": [
            "Sequentially",
            "Quadratically",
            "Randomly",
            "Using a secondary hash function"
        ],
        "answerIndex": 0
    },
    {
        "question": "What is the formal definition of a Deterministic Finite State Automaton (DFA)",
        "options": [
            "(Q, \u03a3, \u03b4, q0, F)",
            "(Q, \u03a3, \u0393, \u03b4, q0)",
            "(V, T, P, S)",
            "(Q, \u03a3, \u03b4, q0)"
        ],
        "answerIndex": 0
    },
    {
        "question": "What is the primary difference between DFA and NFA",
        "options": [
            "DFA accepts more languages than NFA",
            "NFA can have multiple transitions for a single input symbol, DFA cannot",
            "DFA has a stack, NFA does not",
            "NFA is deterministic"
        ],
        "answerIndex": 1
    },
    {
        "question": "In DFA, if there exists a transition \u03b4(q, a) = p, it implies that",
        "options": [
            "From state q, reading input 'a', the automaton will deterministically move to state p",
            "From state q, reading input 'a', it might move to p",
            "The automaton accepts 'a'",
            "State p is a final state"
        ],
        "answerIndex": 0
    },
    {
        "question": "Which of the following is true regarding NFA with \u03b5 transitions",
        "options": [
            "They are more powerful than standard NFA",
            "They can change states without consuming any input symbol",
            "They cannot be converted to DFA",
            "They require a stack"
        ],
        "answerIndex": 1
    },
    {
        "question": "In an NFA with \u03b5 transitions, if \u03b4(q, \u03b5) contains multiple states, what does it indicate",
        "options": [
            "A syntax error in the automaton definition",
            "The automaton can simultaneously transition to all those states without reading an input symbol",
            "The language is context-free",
            "The automaton rejects the input"
        ],
        "answerIndex": 1
    },
    {
        "question": "In regular grammars, production rules are of the form",
        "options": [
            "A \u2192 aB or A \u2192 a",
            "A \u2192 \u03b1 where \u03b1 \u2208 (V \u222a T)*",
            "A \u2192 BC or A \u2192 a",
            "\u03b1A\u03b2 \u2192 \u03b1\u03b3\u03b2"
        ],
        "answerIndex": 0
    },
    {
        "question": "Regular languages are closed under which of the following operations",
        "options": [
            "Union, Concatenation, Kleene Star",
            "Only Union",
            "Intersection and Complementation only",
            "All set operations including subset but excluding Kleene Star"
        ],
        "answerIndex": 0
    },
    {
        "question": "The Pumping Lemma states that for any regular language, there exists a constant 'p' such that any string longer than 'p' can be",
        "options": [
            "Split into three parts (xyz) where y can be repeated any number of times",
            "Reversed to form another valid string",
            "Pushed onto a stack",
            "Converted into a context-free grammar"
        ],
        "answerIndex": 0
    },
    {
        "question": "Chomsky Normal Form (CNF) requires that:",
        "options": [
            "Every production is of the form A \u2192 BC or A \u2192 a",
            "Every production has at least one terminal",
            "There are no non-terminals",
            "The grammar is regular"
        ],
        "answerIndex": 0
    },
    {
        "question": "Ambiguity in context-free grammars:",
        "options": [
            "Can always be resolved",
            "Means a string has more than one leftmost derivation",
            "Is a property of the language, not the grammar",
            "Means the grammar generates a non-regular language"
        ],
        "answerIndex": 1
    },
    {
        "question": "A derivation tree",
        "options": [
            "Is a graphical representation of the derivation of a string",
            "Always evaluates arithmetic expressions",
            "Can only be generated by a DFA",
            "Is used for pumping lemma proofs"
        ],
        "answerIndex": 0
    },
    {
        "question": "Myhill-Nerode Theorem is used to:",
        "options": [
            "Convert NFA to DFA",
            "Find the minimum number of states in a DFA for a regular language",
            "Prove a language is Context-Free",
            "Design Pushdown Automata"
        ],
        "answerIndex": 1
    },
    {
        "question": "The transition function of a NPDA is of the form:",
        "options": [
            "Q \u00d7 (\u03a3 \u222a {\u03b5}) \u00d7 \u0393 \u2192 Finite subsets of Q \u00d7 \u0393*",
            "Q \u00d7 \u03a3 \u2192 Q",
            "Q \u00d7 \u0393 \u2192 Q \u00d7 \u03a3",
            "Q \u00d7 \u03a3 \u00d7 \u0393 \u2192 2^Q"
        ],
        "answerIndex": 0
    },
    {
        "question": "Conversion of Context-Free Grammar (CFG) to Pushdown Automata (PDA) involves",
        "options": [
            "Creating a state for every non-terminal",
            "Using the stack to simulate the leftmost derivation of the grammar",
            "Eliminating \u03b5-productions first",
            "Converting the CFG to regular grammar"
        ],
        "answerIndex": 1
    },
    {
        "question": "According to Pumping Lemma for Context-Free Languages, if L is a context-free language, then there exists a constant p such that:",
        "options": [
            "Any string in L longer than p can be split into 5 parts uvwxy where vx can be pumped",
            "Any string can be split into 3 parts xyz",
            "The language is finite",
            "The grammar must be ambiguous"
        ],
        "answerIndex": 0
    },
    {
        "question": "The production rules in a Context-Sensitive Grammar (CSG) are of the form:",
        "options": [
            "A \u2192 \u03b1",
            "\u03b1 \u2192 \u03b2 where |\u03b1| \u2264 |\u03b2|",
            "A \u2192 aB",
            "\u03b1A\u03b2 \u2192 \u03b1\u03b3\u03b2"
        ],
        "answerIndex": 1
    },
    {
        "question": "Universal Turing Machine is capable of:",
        "options": [
            "Simulating any other Turing Machine given its description and input",
            "Solving the Halting Problem",
            "Running in O(1) time",
            "Accepting only regular languages"
        ],
        "answerIndex": 0
    },
    {
        "question": "The Halting Problem for Turing Machines refers to the problem of determining:",
        "options": [
            "Whether a given Turing Machine will eventually halt on a given input",
            "How many states a machine needs to halt",
            "If a program contains a syntax error",
            "If the tape is infinite"
        ],
        "answerIndex": 0
    },
    {
        "question": "A language is recursively enumerable if:",
        "options": [
            "There exists a Turing Machine that halts and accepts strings in the language, but may loop forever on strings not in the language",
            "There is a DFA for it",
            "A Turing machine will always halt on all inputs",
            "It can be generated by a regular grammar"
        ],
        "answerIndex": 0
    },
    {
        "question": "In Spinlocks",
        "options": [
            "The waiting process blocks and yields the CPU",
            "The waiting process actively spins in a loop checking the lock status",
            "A queue is maintained for waiting processes",
            "No CPU cycles are wasted"
        ],
        "answerIndex": 1
    },
    {
        "question": "If an algorithm has time complexity T(n) = 2T(n/2) + O(n), what is the time complexity using the Master Theorem?",
        "options": [
            "O(n)",
            "O(n log n)",
            "O(n^2)",
            "O(log n)"
        ],
        "answerIndex": 1
    },
    {
        "question": "Which of the following complexities grows the fastest as n increases?",
        "options": [
            "O(n^2)",
            "O(n log n)",
            "O(2^n)",
            "O(n!)"
        ],
        "answerIndex": 3
    },
    {
        "question": "How many additions are required to add two n \u00d7 n sparse matrices stored in a linked list representation?",
        "options": [
            "O(n^2)",
            "O(k1 + k2) where k1 and k2 are the number of non-zero elements",
            "O(n)",
            "O(1)"
        ],
        "answerIndex": 1
    },
    {
        "question": "The postfix expression 5 3 4 * + 9 - is evaluated using a stack. What is the final result?",
        "options": [
            "8",
            "17",
            "-4",
            "12"
        ],
        "answerIndex": 0
    },
    {
        "question": "A sparse matrix of size n \u00d7 n has at most k nonzero elements (k << n\u00b2). What is the optimal space complexity for its storage?",
        "options": [
            "O(n^2)",
            "O(n)",
            "O(k)",
            "O(k^2)"
        ],
        "answerIndex": 2
    },
    {
        "question": "Given an algorithm with recurrence relation T(n) = 3T(n/4) + O(n\u00b2), what is its asymptotic time complexity using the Master Theorem?",
        "options": [
            "O(n^2)",
            "O(n^log4(3))",
            "O(n^2 log n)",
            "O(n)"
        ],
        "answerIndex": 0
    },
    {
        "question": "A circular queue of size n is implemented using an array. What is the condition to check if the queue is full?",
        "options": [
            "front == rear",
            "(rear + 1) % n == front",
            "rear == n - 1",
            "front == 0 && rear == n - 1"
        ],
        "answerIndex": 1
    },
    {
        "question": "What is the worst-case time complexity of inserting an element into a sorted doubly linked list of n elements?",
        "options": [
            "O(1)",
            "O(log n)",
            "O(n)",
            "O(n^2)"
        ],
        "answerIndex": 2
    },
    {
        "question": "If an undirected graph with V vertices and E edges is represented using an adjacency matrix, what is the space complexity?",
        "options": [
            "O(V + E)",
            "O(E^2)",
            "O(V^2)",
            "O(V)"
        ],
        "answerIndex": 2
    },
    {
        "question": "A complete binary tree of height h contains how many nodes?",
        "options": [
            "Exactly 2^h",
            "Between 2^(h-1) and 2^h - 1",
            "Exactly 2^(h+1) - 1",
            "Between 2^h and 2^(h+1) - 1"
        ],
        "answerIndex": 3
    },
    {
        "question": "The number of minimum spanning trees possible in a connected weighted graph with distinct edge weights is:",
        "options": [
            "0",
            "1",
            "More than 1",
            "V - 1"
        ],
        "answerIndex": 1
    },
    {
        "question": "A connected graph has V vertices and (V - 1) edges. What is the maximum number of spanning trees possible?",
        "options": [
            "0",
            "1",
            "V - 1",
            "V"
        ],
        "answerIndex": 1
    },
    {
        "question": "Which algorithm can detect a negative weight cycle in a graph?",
        "options": [
            "Dijkstra's Algorithm",
            "Kruskal's Algorithm",
            "Bellman-Ford Algorithm",
            "Prim's Algorithm"
        ],
        "answerIndex": 2
    },
    {
        "question": "If a minimum spanning tree (MST) of a graph has weight W, adding a new edge of weight X will:",
        "options": [
            "Increase the MST weight",
            "Decrease the MST weight if X is smaller than an edge in the cycle formed",
            "Keep the MST weight the same",
            "Invalidate the MST completely"
        ],
        "answerIndex": 1
    },
    {
        "question": "A graph is bipartite if and only if:",
        "options": [
            "It has no cycles",
            "It can be colored with 2 colors",
            "All vertex degrees are even",
            "It is a complete graph"
        ],
        "answerIndex": 1
    },
    {
        "question": "If a hashing function uniformly distributes n keys into m slots, what is the expected number of keys per slot?",
        "options": [
            "m/n",
            "n/m",
            "1",
            "n"
        ],
        "answerIndex": 1
    },
    {
        "question": "A perfect hash function ensures:",
        "options": [
            "Zero collisions for a known set of keys",
            "Minimum memory usage",
            "O(log n) retrieval time",
            "Dynamic resizing"
        ],
        "answerIndex": 0
    },
    {
        "question": "If the input to a sorting algorithm is already sorted in increasing order, which of the following sorting algorithms runs in O(n) time?",
        "options": [
            "Insertion Sort",
            "Selection Sort",
            "Merge Sort",
            "Quick Sort"
        ],
        "answerIndex": 0
    },
    {
        "question": "Which of the following sorting algorithms has the best worst-case performance?",
        "options": [
            "Quick Sort",
            "Merge Sort",
            "Bubble Sort",
            "Selection Sort"
        ],
        "answerIndex": 1
    },
    {
        "question": "Consider a hash table with chaining for collision resolution. If the load factor is \u03bb (\u03bb = n/m, where n = number of elements and m = number of slots), the average time complexity for search in the worst case is:",
        "options": [
            "O(1)",
            "O(\u03bb)",
            "O(1 + \u03bb)",
            "O(n)"
        ],
        "answerIndex": 2
    },
    {
        "question": "What is the worst-case time complexity of inserting n elements into an initially empty binary heap?",
        "options": [
            "O(1)",
            "O(n)",
            "O(n log n)",
            "O(n^2)"
        ],
        "answerIndex": 2
    },
    {
        "question": "A system executes 300 processes per second, each requiring 5 system calls on average. If a system call takes 2 ms to execute, what is the total system call execution time per second?",
        "options": [
            "3000 ms",
            "1000 ms",
            "1500 ms",
            "600 ms"
        ],
        "answerIndex": 0
    },
    {
        "question": "A process requires 10 ms of CPU time and 5 ms of I/O time, repeating in cycles. If there are 4 such processes in a round-robin scheduler with a time quantum of 5 ms, how many context switches occur in one cycle?",
        "options": [
            "2",
            "4",
            "8",
            "12"
        ],
        "answerIndex": 2
    },
    {
        "question": "Consider the following C code executed on a UNIX system:#include <unistd.h> #include <stdio.h> int main() { fork(); if (fork()) { printf(\"Hello\\n\"); } return 0; } How many times is 'Hello' printed?",
        "options": [
            "1",
            "2",
            "3",
            "4"
        ],
        "answerIndex": 1
    },
    {
        "question": "If a microkernel system moves 80% of the OS services to user mode and context switches add 10% overhead per service call, what is the additional overhead when 1000 system calls are made?",
        "options": [
            "80",
            "100",
            "800",
            "1000"
        ],
        "answerIndex": 0
    },
    {
        "question": "If an OS uses a layered structure with 5 layers and each layer adds a delay of 2 ms per system call, how long does a system call take if it originally required 3 ms?",
        "options": [
            "3 ms",
            "5 ms",
            "10 ms",
            "13 ms"
        ],
        "answerIndex": 3
    },
    {
        "question": "In a time-sharing system, if the time slice is 50 ms and context switching takes 5 ms, what fraction of CPU time is wasted in context switching for 5 processes?",
        "options": [
            "1/10",
            "1/11",
            "1/5",
            "5/55"
        ],
        "answerIndex": 1
    },
    {
        "question": "A system has 5 processes with burst times of {10, 5, 8, 3, 2} ms. Using FCFS scheduling, what is the average waiting time?",
        "options": [
            "11.6 ms",
            "28 ms",
            "14.4 ms",
            "5.6 ms"
        ],
        "answerIndex": 2
    },
    {
        "question": "Consider the following code using a shared variable: int count = 0; void increment() { count++; } void decrement() { count--; } What issue arises if these functions run concurrently?",
        "options": [
            "Deadlock",
            "Race condition",
            "Memory leak",
            "Starvation"
        ],
        "answerIndex": 1
    },
    {
        "question": "A system has a round-robin scheduler with a time quantum of 4 ms. If a process needs 20 ms CPU time, how many times will it be scheduled?",
        "options": [
            "4",
            "5",
            "6",
            "20"
        ],
        "answerIndex": 1
    },
    {
        "question": "A mutex lock implementation ensures:",
        "options": [
            "Mutual exclusion only",
            "No busy waiting",
            "Fairness for all processes",
            "Deadlock prevention"
        ],
        "answerIndex": 0
    },
    {
        "question": "Consider the following pseudocode: semaphore mutex = 1; wait(mutex); critical_section(); signal(mutex); If two processes execute this simultaneously, what happens?",
        "options": [
            "Both enter the critical section",
            "One enters while the other waits",
            "Deadlock occurs",
            "The system crashes"
        ],
        "answerIndex": 1
    },
    {
        "question": "A binary semaphore can take values:",
        "options": [
            "0 and 1",
            "Any positive integer",
            "-1 and 1",
            "Negative integers"
        ],
        "answerIndex": 0
    },
    {
        "question": "Consider a producer-consumer problem where the buffer size is 5. If 10 items are produced and consumed sequentially, how many times will a full buffer occur?",
        "options": [
            "0",
            "2",
            "5",
            "10"
        ],
        "answerIndex": 0
    },
    {
        "question": "A solution using monitors for synchronization ensures:",
        "options": [
            "Implicit mutual exclusion",
            "No context switching",
            "Infinite loops",
            "Direct memory access"
        ],
        "answerIndex": 0
    },
    {
        "question": "A semaphore value of -3 indicates:",
        "options": [
            "3 processes are in the critical section",
            "3 processes are waiting for the resource",
            "The resource has 3 available instances",
            "A syntax error"
        ],
        "answerIndex": 1
    },
    {
        "question": "A system has 4 processes with max resource claims {10, 4, 9, 7} and available resources of 7. Using Banker's Algorithm, can a safe sequence exist?",
        "options": [
            "Yes, always",
            "No, never",
            "Depends on current allocation",
            "Banker's Algorithm doesn't apply here"
        ],
        "answerIndex": 2
    },
    {
        "question": "A system with a 4 KB page size has 64 MB of physical memory. How many frames are available?",
        "options": [
            "4096",
            "16384",
            "32768",
            "65536"
        ],
        "answerIndex": 1
    },
    {
        "question": "If a page replacement algorithm gives 12 page faults for a 3-frame system and 9 faults for a 4-frame system, which anomaly is observed?",
        "options": [
            "No anomaly, this is expected behavior",
            "Belady's Anomaly",
            "Thrashing",
            "Internal Fragmentation"
        ],
        "answerIndex": 0
    },
    {
        "question": "A process requires 100 KB but is allocated 120 KB. What type of fragmentation occurs?",
        "options": [
            "External fragmentation",
            "Internal fragmentation",
            "Data fragmentation",
            "Paging fragmentation"
        ],
        "answerIndex": 1
    },
    {
        "question": "A system with paging uses a 3-level page table with 10-bit entries per level. What is the maximum virtual address space size?",
        "options": [
            "2^10 bytes",
            "2^20 bytes",
            "2^30 bytes",
            "Depends on the page size"
        ],
        "answerIndex": 3
    },
    {
        "question": "Which of the following represents a language which has no pair of consecutive 1\u2019s if \u2211= {0,1}?",
        "options": [
            "(0 + 10)*(1 + \u03b5)",
            "(0 + 1)*",
            "0*1*",
            "(10 + 01)*"
        ],
        "answerIndex": 0
    },
    {
        "question": "The total number of memory locations that can be addressed by a 16-bit address bus is:",
        "options": [
            "16 KB",
            "32 KB",
            "64 KB",
            "128 KB"
        ],
        "answerIndex": 2
    },
    {
        "question": "In a system with a 32-bit address bus and a 16-bit data bus, what is the maximum addressable memory?",
        "options": [
            "2 GB",
            "4 GB",
            "8 GB",
            "16 GB"
        ],
        "answerIndex": 1
    },
    {
        "question": "In a memory system with a 24-bit address bus, what is the maximum addressable memory in bytes?",
        "options": [
            "16 MB",
            "24 MB",
            "32 MB",
            "64 MB"
        ],
        "answerIndex": 0
    },
    {
        "question": "Which of the following is an example of inter-register transfer?",
        "options": [
            "Reading from memory",
            "R1 \u2190 R2",
            "Writing to hard disk",
            "ALU addition"
        ],
        "answerIndex": 1
    },
    {
        "question": "What is the output of an ALU if the inputs are A = 1010, B = 0110, and the operation selected is subtraction?",
        "options": [
            "0100",
            "1100",
            "0010",
            "0111"
        ],
        "answerIndex": 0
    },
    {
        "question": "In a 4-stage pipeline, if each stage takes 2 ns, what is the total time to execute 100 instructions?",
        "options": [
            "200 ns",
            "206 ns",
            "800 ns",
            "400 ns"
        ],
        "answerIndex": 1
    },
    {
        "question": "In a pipelined processor, what is the minimum number of cycles required to execute 10 instructions in a 4-stage pipeline?",
        "options": [
            "10",
            "13",
            "14",
            "40"
        ],
        "answerIndex": 1
    },
    {
        "question": "A direct-mapped cache has the following specifications: Cache size: 32 KB Block size: 64 bytes Main memory size: 1 GB How many bits are required for the tag, index, and offset fields in the memory address?",
        "options": [
            "Tag=15, Index=9, Offset=6",
            "Tag=14, Index=10, Offset=6",
            "Tag=16, Index=8, Offset=6",
            "Tag=12, Index=12, Offset=6"
        ],
        "answerIndex": 0
    },
    {
        "question": "A fully associative cache uses the Least Recently Used (LRU) replacement policy. The cache has 4 blocks, and the following sequence of memory accesses occurs: 1,2,3,4,1,2,5,1,2,3,4,5 How many cache misses occur?",
        "options": [
            "8",
            "9",
            "10",
            "12"
        ],
        "answerIndex": 2
    },
    {
        "question": "A system uses the First-In-First-Out (FIFO) page replacement policy. The main memory can hold 3 pages, and the following sequence of page references occurs: 1,2,3,4,1,2,5,1,2,3,4,5 How many page faults occur?",
        "options": [
            "9",
            "10",
            "11",
            "12"
        ],
        "answerIndex": 0
    },
    {
        "question": "What is the output of the following SQL query? SELECT COUNT(*) FROM EMPLOYEE WHERE Department = 'Sales';",
        "options": [
            "All employee names in Sales",
            "The total number of employees in the Sales department",
            "A boolean value",
            "The salaries of Sales employees"
        ],
        "answerIndex": 1
    },
    {
        "question": "What is the output of the following SQL query? SELECT Name FROM Employee WHERE Salary > (SELECT AVG(Salary) FROM Employee);",
        "options": [
            "The name of the employee with the highest salary",
            "The names of all employees earning above the company average salary",
            "The average salary of the company",
            "The names of all employees"
        ],
        "answerIndex": 1
    },
    {
        "question": "A transaction T is in the partially committed state. Which of the following is true?",
        "options": [
            "It has failed",
            "It is executing its final statement, but changes are not yet permanently recorded",
            "It has successfully recorded all changes to disk",
            "It is waiting for user input"
        ],
        "answerIndex": 1
    },
    {
        "question": "Consider the following wait-for graph for transactions T1, T2 and T3 : -T1 is waiting for T2 -T2 is waiting for T3 -T3 is waiting for T1 Is there a deadlock?",
        "options": [
            "Yes",
            "No",
            "Only if T2 commits",
            "Cannot be determined"
        ],
        "answerIndex": 0
    },
    {
        "question": "Consider the following log entries : If a crash occurs after the last log entry, which transactions need to be redone?",
        "options": [
            "Only uncommitted transactions",
            "Only committed transactions",
            "Both committed and uncommitted",
            "Neither"
        ],
        "answerIndex": 1
    },
    {
        "question": "Logical data independence refers to",
        "options": [
            "Immunity of external schemas to changes in the conceptual schema",
            "Immunity of conceptual schemas to changes in the internal schema",
            "Ability to use any database application",
            "Storing data across different servers"
        ],
        "answerIndex": 0
    },
    {
        "question": "Which DBMS component manages data storage on disk?",
        "options": [
            "Query optimizer",
            "Buffer manager",
            "Storage manager",
            "Transaction manager"
        ],
        "answerIndex": 2
    },
    {
        "question": "A weak entity set always has",
        "options": [
            "A foreign key as its primary key",
            "A total participation constraint with its identifying relationship",
            "No attributes at all",
            "Only one instance"
        ],
        "answerIndex": 1
    },
    {
        "question": "Total participation in ER model means",
        "options": [
            "Every entity in the set must participate in at least one relationship instance",
            "Only one entity participates",
            "All entities have the same attributes",
            "The entity set is weak"
        ],
        "answerIndex": 0
    },
    {
        "question": "Which SQL clause filters groups after aggregation?",
        "options": [
            "WHERE",
            "HAVING",
            "GROUP BY",
            "ORDER BY"
        ],
        "answerIndex": 1
    },
    {
        "question": "Which index is most suitable for range queries?",
        "options": [
            "Hash index",
            "B+ tree index",
            "Bitmap index",
            "Clustered index"
        ],
        "answerIndex": 1
    },
    {
        "question": "A relation in 1NF must have",
        "options": [
            "Atomic values only",
            "No partial dependencies",
            "No transitive dependencies",
            "A composite key"
        ],
        "answerIndex": 0
    },
    {
        "question": "Which SQL object is used to enforce automatic actions on data changes?",
        "options": [
            "View",
            "Sequence",
            "Index",
            "Trigger"
        ],
        "answerIndex": 3
    },
    {
        "question": "If X \u2192 Y holds, then Y is",
        "options": [
            "Functionally dependent on X",
            "Transitively dependent on X",
            "A superkey",
            "A foreign key"
        ],
        "answerIndex": 0
    },
    {
        "question": "Which normal form removes transitive dependency?",
        "options": [
            "1NF",
            "2NF",
            "3NF",
            "BCNF"
        ],
        "answerIndex": 2
    },
    {
        "question": "BCNF requires that for every FD X \u2192 Y, X must be",
        "options": [
            "A prime attribute",
            "A foreign key",
            "A candidate key",
            "A superkey"
        ],
        "answerIndex": 3
    },
    {
        "question": "Minimal cover of FDs is used mainly for",
        "options": [
            "Lossless decomposition",
            "Dependency preservation",
            "Data encryption",
            "Creating views"
        ],
        "answerIndex": 1
    },
    {
        "question": "Which ACID property ensures all-or-nothing execution?",
        "options": [
            "Atomicity",
            "Consistency",
            "Isolation",
            "Durability"
        ],
        "answerIndex": 0
    },
    {
        "question": "A schedule is conflict serializable if",
        "options": [
            "It has no dirty reads",
            "Its precedence graph has no cycles",
            "It avoids cascading aborts",
            "All transactions commit"
        ],
        "answerIndex": 1
    },
    {
        "question": "Dirty read occurs when a transaction reads",
        "options": [
            "Data written by a committed transaction",
            "Data written by an uncommitted transaction",
            "Data from a cache",
            "Data that has been deleted"
        ],
        "answerIndex": 1
    },
    {
        "question": "Which recovery method uses before-image and after-image logs?",
        "options": [
            "Immediate Update",
            "Deferred Update",
            "Shadow Paging",
            "Two-Phase Commit"
        ],
        "answerIndex": 0
    },
    {
        "question": "Two-phase locking has which two phases?",
        "options": [
            "Read and Write",
            "Lock and Unlock",
            "Growing and Shrinking",
            "Start and Commit"
        ],
        "answerIndex": 2
    },
    {
        "question": "Strict 2PL prevents",
        "options": [
            "Deadlocks",
            "Cascading rollbacks",
            "Starvation",
            "Phantom reads"
        ],
        "answerIndex": 1
    },
    {
        "question": "Timestamp ordering protocol avoids",
        "options": [
            "Deadlocks",
            "Dirty reads",
            "Phantom reads",
            "Cascading rollbacks completely"
        ],
        "answerIndex": 0
    },
    {
        "question": "Checkpointing primarily reduces",
        "options": [
            "Database size",
            "Number of transactions",
            "Recovery time",
            "Concurrency control overhead"
        ],
        "answerIndex": 2
    },
    {
        "question": "Which SQL query retrieves all rows from table STUDENT?",
        "options": [
            "SELECT * FROM STUDENT",
            "GET ALL FROM STUDENT",
            "FETCH * FROM STUDENT",
            "SHOW * FROM STUDENT"
        ],
        "answerIndex": 0
    },
    {
        "question": "Which clause is used to filter rows before grouping?",
        "options": [
            "HAVING",
            "WHERE",
            "ORDER BY",
            "SELECT"
        ],
        "answerIndex": 1
    },
    {
        "question": "Which query counts number of rows in EMP table?",
        "options": [
            "SELECT SUM(*) FROM EMP",
            "SELECT TOTAL() FROM EMP",
            "SELECT COUNT(*) FROM EMP",
            "SELECT ROWS(*) FROM EMP"
        ],
        "answerIndex": 2
    },
    {
        "question": "Which SQL keyword removes duplicate rows?",
        "options": [
            "UNIQUE",
            "DISTINCT",
            "NO DUP",
            "FILTER"
        ],
        "answerIndex": 1
    },
    {
        "question": "Which query finds average salary department-wise?",
        "options": [
            "SELECT AVG(salary) FROM EMP",
            "SELECT dept, AVG(salary) FROM EMP GROUP BY dept",
            "SELECT AVG(salary) GROUP BY dept FROM EMP",
            "SELECT dept, AVG(salary) FROM EMP ORDER BY dept"
        ],
        "answerIndex": 1
    },
    {
        "question": "HAVING clause is used to filter",
        "options": [
            "Tables",
            "Rows",
            "Groups",
            "Columns"
        ],
        "answerIndex": 2
    },
    {
        "question": "Which query finds departments having more than 5 employees?",
        "options": [
            "SELECT dept FROM EMP WHERE COUNT(*) > 5",
            "SELECT dept FROM EMP GROUP BY dept HAVING COUNT(*) > 5",
            "SELECT dept FROM EMP HAVING COUNT(*) > 5",
            "SELECT dept FROM EMP GROUP BY dept WHERE COUNT(*) > 5"
        ],
        "answerIndex": 1
    },
    {
        "question": "GROUP BY is mandatory when using",
        "options": [
            "Aggregate functions along with non-aggregate columns in SELECT",
            "ORDER BY",
            "DISTINCT",
            "WHERE"
        ],
        "answerIndex": 0
    },
    {
        "question": "A subquery is a query written",
        "options": [
            "Outside another query",
            "Inside another query",
            "In a separate file",
            "Only in the FROM clause"
        ],
        "answerIndex": 1
    },
    {
        "question": "Which operator is used with subquery returning multiple values?",
        "options": [
            "=",
            "IN",
            "LIKE",
            "BETWEEN"
        ],
        "answerIndex": 1
    },
    {
        "question": "Which subquery executes once for entire query?",
        "options": [
            "Correlated subquery",
            "Nested subquery (uncorrelated)",
            "Scalar subquery",
            "Table subquery"
        ],
        "answerIndex": 1
    },
    {
        "question": "Correlated subquery is evaluated",
        "options": [
            "Once for the entire query",
            "Once for every row processed by the outer query",
            "After the outer query completes",
            "Only if it returns a single value"
        ],
        "answerIndex": 1
    },
    {
        "question": "Which join returns only matching rows?",
        "options": [
            "INNER JOIN",
            "LEFT JOIN",
            "RIGHT JOIN",
            "FULL OUTER JOIN"
        ],
        "answerIndex": 0
    },
    {
        "question": "Which join returns all rows from left table?",
        "options": [
            "INNER JOIN",
            "LEFT OUTER JOIN",
            "RIGHT OUTER JOIN",
            "NATURAL JOIN"
        ],
        "answerIndex": 1
    },
    {
        "question": "Natural join matches tables based on",
        "options": [
            "Foreign keys",
            "Primary keys",
            "Columns with the same name and data type",
            "Explicit ON conditions"
        ],
        "answerIndex": 2
    },
    {
        "question": "Which join produces Cartesian product?",
        "options": [
            "INNER JOIN",
            "OUTER JOIN",
            "CROSS JOIN",
            "SELF JOIN"
        ],
        "answerIndex": 2
    },
    {
        "question": "Which query returns highest salary from EMP table?",
        "options": [
            "SELECT HIGH(salary) FROM EMP",
            "SELECT TOP(salary) FROM EMP",
            "SELECT MAX(salary) FROM EMP",
            "SELECT MAX_SALARY FROM EMP"
        ],
        "answerIndex": 2
    },
    {
        "question": "EXISTS operator checks",
        "options": [
            "If a table exists",
            "If a subquery returns any rows",
            "If a value is null",
            "If a column exists"
        ],
        "answerIndex": 1
    },
    {
        "question": "ORDER BY sorts result by default in",
        "options": [
            "Descending order",
            "Ascending order",
            "Random order",
            "Insertion order"
        ],
        "answerIndex": 1
    },
    {
        "question": "Which keyword limits number of rows in SQL?",
        "options": [
            "LIMIT (or TOP in SQL Server, ROWNUM in Oracle)",
            "RESTRICT",
            "MAXROWS",
            "CEIL"
        ],
        "answerIndex": 0
    }
];
