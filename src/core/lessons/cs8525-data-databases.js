/* AQA GCSE Computer Science 8525 course data: Relational databases and SQL (3.7). */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else { root.OnTaskCs8525Parts = root.OnTaskCs8525Parts || []; var list = factory(); for (var i = 0; i < list.length; i++) root.OnTaskCs8525Parts.push(list[i]); }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  function L(id, sp, diff, title, summary, teach, examples, terms, facts, calcs, choice, written, extra) {
    return Object.assign({ id: id, sec: 'databases', sp: sp, diff: diff, title: title, summary: summary, teach: teach, examples: examples, terms: terms, facts: facts, calcs: calcs, choice: choice, written: written }, extra || {});
  }
  return [
    L('databases-relational-concepts', '3.7.1', 'foundation',
      'What a relational database is',
      'Explain what a database and a relational database are and why tables are linked by keys.',
      'A database is an organised store of related data that allows users to add, search, update and delete information efficiently. A flat-file database stores all data in one table, which can lead to repeated data. A relational database stores data in several related tables, each about one type of thing, such as Students, Courses and Enrolments. The tables are linked using keys: a primary key uniquely identifies each record in a table, and a foreign key in one table refers to the primary key in another. Splitting data into linked tables reduces duplication, keeps data consistent and lets queries combine information from different tables. Relational databases are managed by database management software and accessed using SQL or a user interface.',
      [
        'A school database has a Students table, a Courses table and an Enrolments table linking students to courses.',
        'The Students table has StudentID as its primary key; the Enrolments table stores StudentID as a foreign key referring to Students.',
        'A single flat-file table would repeat a student\'s name and course title on every enrolment row, risking duplication.'
      ],
      [
        ['database', 'An organised collection of related data that can be stored, searched, updated and managed.'],
        ['relational database', 'A database made of several tables linked by primary and foreign keys.'],
        ['flat-file database', 'A database that stores all data in a single table, often repeating data.'],
        ['record', 'One row in a database table, describing one item such as one student.']
      ],
      [
        ['What is a relational database?', 'several linked tables;multiple tables linked by keys;tables linked by keys', 'A relational database stores data in several tables linked by primary and foreign keys.', 'Linked tables.'],
        ['What links two tables in a relational database?', 'keys;primary and foreign keys;foreign key', 'Primary and foreign keys link tables together.', 'Keys.'],
        ['What is a record?', 'a row in a table;one row;one item', 'A record is one row of a table describing one item.', 'Row.'],
        ['Why use several tables instead of one?', 'reduce duplication;avoid repeated data;reduce redundancy', 'Separate linked tables reduce duplicated data and keep it consistent.', 'Avoid repeating data.']
      ],
      [
        ['A database has 3 tables: Students, Courses and Enrolments. How many tables is that?', 3, 'There are 3 tables.', 0, '3', 'Count them.'],
        ['A flat-file table stores 10 students in 1 table. A relational version uses 3 tables. How many more tables is that?', 2, '3 - 1 = 2 more tables.', 0, '2', 'Subtract the table counts.']
      ],
      ['Which best describes a relational database?', ['Data stored in several tables linked by keys', 'A single table with all data repeated', 'A spreadsheet with no keys', 'A type of network protocol'], 0, 'A relational database splits data into linked tables connected by primary and foreign keys.', 'Linked tables and keys.'],
      {
        p: 'Explain what a relational database is and why it is often better than a flat-file database.',
        kp: [
          ['relational database uses several linked tables', ['several tables', 'multiple tables', 'linked tables', 'tables']],
          ['tables are linked by primary and foreign keys', ['primary key', 'foreign key', 'keys']],
          ['flat-file stores all data in one table', ['one table', 'single table', 'flat-file', 'flat file']],
          ['linked tables reduce duplication/redundancy and keep data consistent', ['redundancy', 'duplication', 'duplicated', 'repeated', 'consistent', 'inconsistency']]
        ], min: 3,
        model: 'A relational database stores data in several tables linked by primary and foreign keys. A flat-file database stores everything in one table, which often repeats data. Splitting data into linked tables reduces duplication (redundancy) and helps keep data consistent.',
        w: 'Mention linked tables with keys and contrast with a single flat-file table.',
        h: 'Several linked tables with keys -> less duplication and inconsistency.'
      })
    ,
    L('tables-records-fields-types', '3.7.1', 'foundation',
      'Tables, records, fields and data types',
      'Identify tables, records, fields and appropriate field data types in a database design.',
      'A relational database is made of tables. Each table has a structure of fields (columns), and each field has a name and a data type. A record is one row containing the values for one item. Choosing suitable data types is important: text (string) for names and codes, integer (number) for whole numbers such as age or quantity, decimal/currency (real) for prices, date/time for dates, Boolean (yes/no) for true/false flags, and auto-number for generated IDs. Good design also avoids storing calculated values that could be derived, and uses validation such as required fields, range checks, length checks and lookup lists to keep data accurate. Field names should be clear and consistent, with no spaces where SQL would be harder to write.',
      [
        'In a Students table, StudentID, FirstName, LastName, DateOfBirth and IsActive are fields; one row for Ella Smith is a record.',
        'DateOfBirth should be a date type, not text, so comparisons such as older than 16 work correctly.',
        'A price field should be currency/decimal, not text, so totals can be calculated.'
      ],
      [
        ['field', 'A column in a database table with a name and a data type, such as FirstName (text).'],
        ['data type', 'The kind of data a field can store, such as text, integer, decimal, date or Boolean.'],
        ['table', 'A collection of records about one type of thing, arranged in rows and columns.'],
        ['validation', 'Rules that check entered data is sensible, such as range, length or presence checks.']
      ],
      [
        ['What is a field?', 'a column in a table;a column;one item of data about a record', 'A field is a column in a table with a name and data type.', 'Column.'],
        ['Which data type is best for a date of birth?', 'date;date/time;date type', 'A date type stores dates so they can be compared and sorted correctly.', 'Calendar value.'],
        ['Which data type is best for a price?', 'currency;decimal;real;money;decimal/currency', 'Prices need decimal/currency type for accurate calculations with pence.', 'Money with decimals.'],
        ['Which data type stores true or false?', 'Boolean;yes/no;bool', 'A Boolean field stores true/false or yes/no values.', 'True or false.']
      ],
      [
        ['A table has 5 fields and 12 records. How many values are stored?', 60, '5 × 12 = 60 values (ignoring empty cells).', 0, '60', 'Multiply fields by records.'],
        ['A table has 4 columns. How many fields is that?', 4, 'Columns and fields are the same in a simple table: 4.', 0, '4', 'Field = column.']
      ],
      ['Which data type is most suitable for a phone number stored as 07123456789?', ['Text', 'Integer', 'Boolean', 'Date'], 0, 'Phone numbers are identifiers, not quantities to calculate, and leading zeros must be kept, so store them as text.', 'You never add phone numbers.'],
      {
        p: 'Explain the difference between a record and a field and state a suitable data type for a customer name and a price.',
        kp: [
          ['record is a row containing all fields for one item/person', ['row', 'one item', 'one person', 'one customer', 'all fields']],
          ['field is a column/a single piece of data with a data type', ['column', 'single piece', 'one item of data', 'attribute', 'data type']],
          ['name should be text/string', ['text', 'string', 'varchar']],
          ['price should be currency/decimal/real', ['currency', 'decimal', 'real', 'money', 'number with decimals']]
        ], min: 3,
        model: 'A record is one row in a table containing all the fields for one item, such as one customer. A field is one column, a single piece of data with a data type. A customer name should be stored as text, and a price as currency or decimal so pence and calculations work correctly.',
        w: 'Row versus column, then name = text and price = currency/decimal.',
        h: 'Record = row; field = column; name text, price decimal/currency.'
      })
    ,
    L('primary-foreign-keys', '3.7.1', 'core',
      'Primary keys and foreign keys',
      'Explain the role of primary keys and foreign keys and identify them in table designs.',
      'A primary key is a field that uniquely identifies each record in a table. It must be unique for every row and cannot be empty; examples are StudentID, OrderNumber or ISBN. Primary keys are often auto-numbered integers, but they can be text codes. A foreign key is a field in one table that refers to the primary key in another table, creating a relationship between the tables. For example, Enrolments(StudentID, CourseID) has StudentID as a foreign key referring to Students(StudentID) and CourseID as a foreign key referring to Courses(CourseID). Foreign keys can repeat in their own table (many enrolments can have the same StudentID), but each value must match an existing primary key or be empty. Keys enforce referential integrity: you cannot enrol a student who does not exist in the Students table.',
      [
        'In Students(StudentID, FirstName, LastName), StudentID is the primary key because no two students share it.',
        'In Enrolments(EnrolmentID, StudentID, CourseID, Grade), StudentID and CourseID are foreign keys linking to the Students and Courses tables.',
        'An order table uses OrderID as primary key, and OrderItems uses OrderID as a foreign key so each item belongs to a real order.'
      ],
      [
        ['primary key', 'A field that uniquely identifies each record in a table and cannot be duplicated or empty.'],
        ['foreign key', 'A field in one table that refers to the primary key of another table to link records.'],
        ['relationship', 'A link between two tables created by matching a foreign key to a primary key.'],
        ['referential integrity', 'The rule that a foreign key must match an existing primary key or be empty.']
      ],
      [
        ['What is a primary key?', 'a field that uniquely identifies each record;unique identifier;uniquely identifies a record', 'A primary key uniquely identifies each record in a table.', 'Unique row identifier.'],
        ['What is a foreign key?', 'a field that refers to the primary key of another table;links to another table;reference to another table', 'A foreign key in one table refers to the primary key in another table.', 'Link to another table.'],
        ['Can a primary key be repeated in the same table?', 'no', 'Every record must have a different primary key value, so it cannot repeat.', 'It must be unique.'],
        ['Can a foreign key value repeat in its table?', 'yes', 'Many records can refer to the same primary key, so foreign key values can repeat.', 'Many rows can link to one row.']
      ],
      [
        ['A table has 25 students and each has a unique StudentID. How many different primary key values are there?', 25, 'Each record has a unique key, so there are 25 different values.', 0, '25', 'One unique key per record.'],
        ['A student can take 4 courses and each enrolment row has one StudentID. How many times can that StudentID appear as a foreign key?', 4, 'One appearance per enrolment, so up to 4 times.', 0, '4', 'One row per course.']
      ],
      ['Which field would be the best primary key for a Students table?', ['StudentID (unique code)', 'FirstName', 'LastName', 'YearGroup'], 0, 'StudentID is unique to each student; names and year groups can repeat.', 'Which value is unique?'],
      {
        p: 'Explain the difference between a primary key and a foreign key using an example of two linked tables.',
        kp: [
          ['primary key uniquely identifies each record in its table', ['unique', 'identifies each record', 'identifies a record']],
          ['primary key cannot repeat/be empty', ['cannot repeat', 'not repeat', 'no duplicates', 'unique for every']],
          ['foreign key refers to/matches the primary key of another table', ['refers to', 'matches', 'links to', 'primary key of another table', 'another table']],
          ['example such as Enrolments.StudentID refers to Students.StudentID', ['enrolment', 'studentid', 'student_id', 'order', 'customerid', 'courseid']]
        ], min: 3,
        model: 'A primary key uniquely identifies each record in its own table and cannot repeat, for example Students.StudentID. A foreign key is a field in another table that refers to a primary key, for example Enrolments.StudentID refers to Students.StudentID, linking each enrolment to the correct student.',
        w: 'Contrast unique identifier with a reference to another table and give an example.',
        h: 'Primary = unique ID in its table; foreign = copy of an ID that points to another table.'
      })
    ,
    L('redundancy-inconsistency', '3.7.1', 'core',
      'Data redundancy and inconsistency',
      'Explain how poor database design causes redundant data and inconsistent data, and how normalising into linked tables fixes it.',
      'Data redundancy means the same data is stored more than once. In a flat-file table, a student\'s name and address might be repeated on every course enrolment row. This wastes storage and creates a risk of data inconsistency: if the address is changed on one row but not the others, the database holds conflicting values and it becomes unclear which is correct. Redundancy also makes updating slower and allows insertion, update and deletion anomalies, such as being unable to store a new course with no students yet. Relational design reduces redundancy by separating data into linked tables so each fact is stored once. For example, student details live only in Students and course titles only in Courses, while Enrolments stores just the keys that link them. Updating a student\'s address then means changing one row in Students and every linked query sees the new value.',
      [
        'If 20 enrolment rows repeat the same address and a student moves house, all 20 rows must be updated or the data becomes inconsistent.',
        'A flat-file table cannot store a new course with no students because course details only exist on student rows; separating Courses fixes this insertion anomaly.',
        'In a relational design, the student address appears once in Students and Enrolments stores only StudentID, eliminating redundant copies.',
        'A course title repeated on 300 enrolment rows can be stored once in Courses and referenced by CourseID, saving storage and preventing mismatched titles.'
      ],
      [
        ['data redundancy', 'Storing the same data more than once in a database, wasting space and risking inconsistency.'],
        ['data inconsistency', 'When repeated copies of the same data do not match, so it is unclear which is correct.'],
        ['update anomaly', 'An error caused by updating one copy of repeated data but missing other copies.'],
        ['normalisation', 'Organising data into linked tables so each fact is stored once and redundancy is reduced.']
      ],
      [
        ['What is data redundancy?', 'storing the same data more than once;duplicate data;repeated data', 'Redundancy is storing the same data in more than one place.', 'Repeated data.'],
        ['What is data inconsistency?', 'repeated data does not match;conflicting copies;data values disagree', 'Inconsistency happens when copies of the same data differ.', 'Copies disagree.'],
        ['How does splitting into linked tables reduce redundancy?', 'each fact stored once;data stored once;no repeated rows', 'Linked tables store each fact in one place and use keys to link them.', 'Store each fact once.'],
        ['What happens when a student address is updated in a normalised design?', 'change one row in Students;only one record;single update', 'The address is stored once in Students, so one update fixes all linked rows.', 'Only one place to edit.']
      ],
      [
        ['A flat-file table repeats an address on 20 rows. A student updates the address on only 18 rows. How many rows are now inconsistent?', 2, '20 - 18 = 2 rows still have the old address.', 0, '2', 'Find the unchanged rows.'],
        ['A course appears in 15 enrolment rows in a flat file. How many extra copies of the course title are stored if it only needs to exist once?', 14, '15 - 1 = 14 extra copies.', 0, '14', 'Subtract the one needed copy.']
      ],
      ['Which problem is caused by data redundancy?', ['The same data is copied in several places and can become inconsistent', 'The database becomes automatically faster', 'Primary keys stop being unique', 'No data can be stored at all'], 0, 'Redundancy wastes space and means updates must change every copy or the copies disagree (inconsistency).', 'Repeated copies can disagree.'],
      {
        p: 'Explain how data redundancy can lead to data inconsistency and how a relational design reduces this problem.',
        kp: [
          ['redundancy means the same data is stored more than once', ['same data', 'stored more than once', 'repeated', 'duplicate']],
          ['inconsistency happens when one copy is updated and others are not', ['updated', 'one copy', 'others are not', 'do not match', 'different values', 'disagree']],
          ['relational design stores each fact once in linked tables', ['each fact once', 'stored once', 'one place', 'linked tables', 'separate tables']],
          ['updates only need changing in one place, so all linked records match', ['one place', 'one row', 'single update', 'automatically match', 'consistent']]
        ], min: 3,
        model: 'Redundancy means the same data is stored more than once. If one copy is updated and others are not, the copies no longer match, causing inconsistency. A relational design stores each fact once in linked tables using keys, so updating the one stored copy keeps all linked records consistent.',
        w: 'Link repeated data to mismatched copies, then say separate linked tables store facts once.',
        h: 'Redundancy = repeated copies; inconsistency = copies disagree; relational = one copy with keys.',
        r: 'Redundancy is repeated data. If a repeated value is changed on only some rows, the copies disagree (inconsistency). Linked tables store each fact once, so one update keeps everything consistent.'
      }, { rich: true,
        analogy: 'Imagine writing every student\'s address on every course sign-up sheet in a school. If a family moves house, every sheet must be corrected; miss one and two sheets disagree. A relational database is like keeping one master contact list (Students) and having sign-up sheets store only the student ID. Change the address once on the master list and every sheet points to the correct, up-to-date address.',
        formal: 'Step 1: identify repeating groups: data that appears in more than one row, such as student name and address repeated per enrolment. Step 2: decide the separate entities and give each a table with a primary key: Students(StudentID, Name, Address), Courses(CourseID, Title), Enrolments(EnrolmentID, StudentID, CourseID, Grade). Step 3: replace repeated data in the link table with foreign keys. Step 4: result: each fact is stored once, so updating it requires one row change and redundancy/inconsistency are removed.',
        faded: {
          prompt: 'Complete the fix: a flat-file table repeats a student\'s address on 5 rows. In the relational design, where should the address be stored?',
          steps: ['The address describes the student, not the enrolment.', 'The Students table has one row per student with a unique StudentID.', 'Enrolments will refer to Students using StudentID as a foreign key.', 'So which table stores the address?'],
          answer: 'Students', accept: ['students', 'students table', 'student table', 'the students table'],
          hint: 'It is the table that holds one row per student.',
          why: 'The address belongs in the Students table, stored once per student; Enrolments links to it with StudentID.'
        },
        misconception: 'cs-sql-where',
        reteach: 'Separate repeating data into its own table with a primary key. Link tables by storing the primary key as a foreign key. Each fact is stored once, so updating it cannot create mismatched copies.',
        teachBack: [
          'Redundancy is storing the same data more than once.',
          'Inconsistency happens when repeated copies do not match after an update.',
          'A relational design stores each fact once in a table with a primary key.',
          'Foreign keys link tables so one update keeps all related records consistent.'
        ]
      })
    ,
    L('sql-select-from-where', '3.7.2', 'foundation',
      'SQL: SELECT, FROM and WHERE',
      'Write SQL queries using SELECT, FROM and WHERE, including AND, OR and comparison operators.',
      'SQL (Structured Query Language) is used to create, read, update and delete data in a relational database. A basic query uses SELECT to list the fields you want, FROM to name the table, and WHERE to filter rows. SELECT * returns every field. Text values are put in single quotes, numbers are not; comparison operators include =, <>, >, <, >= and <=. Conditions can be combined with AND (both true) and OR (at least one true). For example, SELECT FirstName, LastName FROM Students WHERE YearGroup = 11; returns the names of Year 11 students. You can sort results with ORDER BY and aggregate with COUNT, SUM, AVG, MIN and MAX. Keyword case does not matter in most systems, but consistent capitalisation is good style; end statements with a semicolon.',
      [
        'SELECT * FROM Students; returns every field of every student record.',
        'SELECT FirstName, LastName FROM Students WHERE YearGroup = 11; returns names of Year 11 students.',
        'SELECT Title FROM Courses WHERE Level = \'GCSE\' AND Credits >= 2; uses text in quotes and a number without quotes.'
      ],
      [
        ['SQL', 'Structured Query Language, used to query and modify relational databases.'],
        ['SELECT', 'The SQL clause that specifies which fields (or * for all fields) to return.'],
        ['WHERE', 'The SQL clause that filters records using a condition.'],
        ['SELECT *', 'SQL shorthand to return every field from the specified table.']
      ],
      [
        ['Which SQL clause chooses the table?', 'FROM', 'FROM names the table the data comes from.', 'Where is the data from?'],
        ['Which SQL clause filters rows?', 'WHERE', 'WHERE specifies a condition that rows must meet.', 'Which rows match?'],
        ['How do you write a text value in SQL?', 'in single quotes;single quotes;quotes', 'Text values are enclosed in single quotes, for example \'GCSE\'.', 'Quote it.'],
        ['What does SELECT * mean?', 'all fields;every field;select every field', 'SELECT * returns every field in the table.', 'Star means all.']
      ],
      [
        ['How many clauses are in SELECT FirstName FROM Students WHERE YearGroup = 11?', 3, 'SELECT, FROM and WHERE are 3 clauses.', 0, '3', 'SELECT, FROM, WHERE.'],
        ['A table has 40 students and 12 are in Year 11. How many rows does a WHERE YearGroup = 11 query return?', 12, 'Only the 12 matching rows are returned.', 0, '12', 'Count matching rows.']
      ],
      ['Which SQL query returns the LastName of students in Year 10?', ['SELECT LastName FROM Students WHERE YearGroup = 10;', 'SELECT Students WHERE LastName = 10;', 'FROM Students SELECT YearGroup = 10;', 'GET LastName FROM Students;'], 0, 'SELECT chooses the field, FROM names the table and WHERE filters YearGroup = 10.', 'SELECT field FROM table WHERE condition.'],
      {
        p: 'Explain the purpose of SELECT, FROM and WHERE in an SQL query and write a query to return the FirstName of students in Year 9.',
        kp: [
          ['SELECT chooses fields to return', ['select', 'chooses fields', 'lists fields', 'which fields']],
          ['FROM names the table', ['from', 'names the table', 'table']],
          ['WHERE filters rows by a condition', ['where', 'filters', 'condition', 'rows']],
          ['query: SELECT FirstName FROM Students WHERE YearGroup = 9;', ['select firstname from students where yeargroup = 9', 'select firstname from students where yeargroup=9']]
        ], min: 3,
        model: 'SELECT chooses which fields to return, FROM names the table, and WHERE filters the rows using a condition. The query is: SELECT FirstName FROM Students WHERE YearGroup = 9;',
        w: 'State each clause role and give the query in SELECT ... FROM ... WHERE ... order.',
        h: 'SELECT FirstName FROM Students WHERE YearGroup = 9;'
      })
    ,
    L('sql-order-by', '3.7.2', 'core',
      'SQL: sorting with ORDER BY and aggregate functions',
      'Use ORDER BY ASC and DESC to sort query results and use COUNT, SUM and AVG to summarise data.',
      'ORDER BY sorts the rows returned by a query. It comes after WHERE (if there is one) and is followed by the field to sort by; ASC sorts ascending (A to Z, lowest to highest) and DESC sorts descending (Z to A, highest to lowest). ASC is the default if you do not specify a direction. You can sort by more than one field, for example ORDER BY YearGroup ASC, LastName ASC, and sorting a WHERE-filtered set only sorts the matching rows. Aggregate functions summarise many rows: COUNT counts rows or non-empty values, SUM adds numbers, AVG gives the mean, MIN and MAX find the smallest and largest. For example, SELECT COUNT(*) FROM Students WHERE YearGroup = 11; returns the number of Year 11 students, and SELECT AVG(Score) FROM Results; returns the average score.',
      [
        'SELECT LastName FROM Students ORDER BY LastName ASC; lists surnames alphabetically from A to Z.',
        'SELECT Title, Price FROM Products WHERE Category = \'Books\' ORDER BY Price DESC; lists books most expensive first.',
        'SELECT COUNT(*) FROM Enrolments WHERE CourseID = \'CS1\'; counts how many students are enrolled on course CS1.'
      ],
      [
        ['ORDER BY', 'SQL clause that sorts the result rows by one or more fields, ascending or descending.'],
        ['ASC', 'Sort order from smallest to largest or A to Z; the default for ORDER BY.'],
        ['DESC', 'Sort order from largest to smallest or Z to A.'],
        ['aggregate function', 'A function that summarises multiple rows into one value, such as COUNT, SUM or AVG.']
      ],
      [
        ['Which clause sorts results in SQL?', 'ORDER BY;order by', 'ORDER BY sorts the result rows.', 'Order the rows.'],
        ['Which keyword sorts highest to lowest?', 'DESC;descending', 'DESC sorts in descending order: highest first or Z to A.', 'Descending.'],
        ['What does COUNT(*) return?', 'number of rows;row count;count of rows', 'COUNT(*) counts the number of rows returned.', 'How many rows.'],
        ['What is the default sort order if no ASC or DESC is given?', 'ASC;ascending;asc', 'ORDER BY defaults to ascending order.', 'Lowest first.']
      ],
      [
        ['A query returns scores 12, 18 and 24. What is AVG(Score)?', 18, '(12 + 18 + 24) / 3 = 54 / 3 = 18.', 0, '18', 'Add the values and divide by 3.'],
        ['A query returns scores 5, 10, 10 and 15. What is SUM(Score)?', 40, '5 + 10 + 10 + 15 = 40.', 0, '40', 'Add all four values.']
      ],
      ['Which query lists products from highest price to lowest?', ['SELECT Title, Price FROM Products ORDER BY Price DESC;', 'SELECT Title, Price FROM Products ORDER BY Price ASC;', 'SELECT Title, Price FROM Products WHERE Price DESC;', 'SELECT Title, Price FROM Products SORT Price;'], 0, 'ORDER BY Price DESC sorts by price from highest to lowest.', 'DESC means descending.'],
      {
        p: 'Explain what ORDER BY does and write an SQL query to list student LastNames in alphabetical order.',
        kp: [
          ['ORDER BY sorts the result rows', ['sorts', 'sort', 'orders', 'order rows']],
          ['ASC is ascending/alphabetical and DESC is descending', ['asc', 'ascending', 'alphabetical', 'desc']],
          ['query uses SELECT LastName FROM Students', ['select lastname from students', 'select lastname from students order by']],
          ['query includes ORDER BY LastName ASC or ORDER BY LastName', ['order by lastname', 'order by lastname asc', 'order by lastname;']]
        ], min: 3,
        model: 'ORDER BY sorts the rows returned by a query; ASC sorts ascending (A to Z) and DESC descending (Z to A). The query is: SELECT LastName FROM Students ORDER BY LastName ASC;',
        w: 'Say what ORDER BY does and give the query with ORDER BY LastName.',
        h: 'SELECT LastName FROM Students ORDER BY LastName ASC;'
      })
    ,
    L('sql-two-table-queries', '3.7.2', 'core',
      'SQL: querying two linked tables',
      'Retrieve data from two related tables using a join condition that matches a foreign key to a primary key.',
      'Relational databases split data across linked tables, so queries often need data from two tables. To combine them, list both tables in FROM and add a WHERE condition that matches the foreign key in one table to the primary key in the other. For example, to list student names with their course titles, use Students and Enrolments matching Students.StudentID = Enrolments.StudentID, and also include Courses matching Enrolments.CourseID = Courses.CourseID if the course title is needed. Table names can be shortened with aliases such as s, e and c. The modern JOIN ... ON syntax does the same job: SELECT s.FirstName, c.Title FROM Students s JOIN Enrolments e ON s.StudentID = e.StudentID JOIN Courses c ON e.CourseID = c.CourseID;. Always include the linking condition, otherwise every row pairs with every row of the other table (a Cartesian product).',
      [
        'SELECT Students.FirstName, Enrolments.Grade FROM Students, Enrolments WHERE Students.StudentID = Enrolments.StudentID; lists names with grades.',
        'SELECT s.LastName, c.Title FROM Students s JOIN Enrolments e ON s.StudentID = e.StudentID JOIN Courses c ON e.CourseID = c.CourseID; lists students and their course titles.',
        'Adding WHERE c.Level = \'GCSE\' after the join conditions filters the joined result.'
      ],
      [
        ['join', 'Combining rows from two or more tables using a condition that matches related keys.'],
        ['join condition', 'A WHERE or ON condition matching a foreign key to a primary key, such as Students.StudentID = Enrolments.StudentID.'],
        ['table alias', 'A short name for a table in a query, such as s for Students, to make fields easier to write.'],
        ['Cartesian product', 'Every row of one table paired with every row of another, caused by joining without a linking condition.']
      ],
      [
        ['What condition links Students and Enrolments?', 'Students.StudentID = Enrolments.StudentID;studentid matches studentid;match the studentid', 'The foreign key Enrolments.StudentID must equal the primary key Students.StudentID.', 'Match the ID fields.'],
        ['Which keyword combines tables using ON in modern SQL?', 'JOIN;INNER JOIN;join', 'JOIN ... ON connects tables using a condition.', 'It joins tables.'],
        ['What happens if you forget the join condition?', 'Cartesian product;every row paired with every row;too many rows', 'Without a linking condition, every row of one table pairs with every row of the other.', 'Everything pairs with everything.'],
        ['Why use table aliases?', 'shorter queries;easier to read;avoid repeating table names', 'Aliases such as s for Students make field references shorter and clearer.', 'Short table names.']
      ],
      [
        ['A Students table has 10 rows and Enrolments has 20 rows. A correct join returns 30 matching rows; how many rows would an unlinked join return?', 200, '10 × 20 = 200 rows in a Cartesian product.', 0, '200', 'Multiply the row counts.'],
        ['How many tables are combined in a query listing students and course titles?', 3, 'Students, Enrolments and Courses: 3 tables.', 0, '3', 'Students, Enrolments, Courses.']
      ],
      ['Which SQL query lists student LastNames with the Titles of courses they take?', ['SELECT s.LastName, c.Title FROM Students s JOIN Enrolments e ON s.StudentID = e.StudentID JOIN Courses c ON e.CourseID = c.CourseID;', 'SELECT LastName, Title FROM Students, Courses;', 'SELECT s.LastName FROM Students WHERE CourseID = c.CourseID;', 'SELECT Title FROM Courses ORDER BY LastName;'], 0, 'It joins Students to Enrolments by StudentID and Enrolments to Courses by CourseID, returning names with course titles.', 'Each table must be linked through Enrolments.'],
      {
        p: 'Explain how to retrieve data from two linked tables in SQL and give an example using Students and Enrolments.',
        kp: [
          ['list both tables in FROM or use JOIN', ['from', 'join', 'two tables', 'both tables']],
          ['match foreign key to primary key in WHERE or ON', ['where', 'on', 'foreign key', 'primary key', 'studentid =', 'matches']],
          ['example condition Students.StudentID = Enrolments.StudentID', ['students.studentid = enrolments.studentid', 's.studentid = e.studentid', 'studentid = studentid']],
          ['otherwise Cartesian product/every row paired', ['cartesian', 'every row', 'all rows paired', 'incorrect rows']]
        ], min: 3,
        model: 'List both tables in FROM or use JOIN, and add a WHERE or ON condition matching the foreign key to the primary key, for example Students.StudentID = Enrolments.StudentID. For example: SELECT Students.FirstName, Enrolments.Grade FROM Students, Enrolments WHERE Students.StudentID = Enrolments.StudentID; without the condition you get a Cartesian product where every row pairs with every row.',
        w: 'Mention both tables and the key-matching condition, and show the condition.',
        h: 'FROM Students, Enrolments WHERE Students.StudentID = Enrolments.StudentID.'
      })
    ,
    L('sql-insert', '3.7.2', 'core',
      'SQL: adding records with INSERT INTO',
      'Write SQL INSERT INTO statements to add new records with the correct values in the correct field order.',
      'INSERT INTO adds a new row (record) to a table. The syntax is INSERT INTO TableName (field1, field2, ...) VALUES (value1, value2, ...);. The field list and value list must be in the same order and have the same number of items. Text and date values go in single quotes, numbers do not; Boolean values may be TRUE/FALSE or 1/0 depending on the database. If you list every field in table order you may omit the field list, but naming fields is safer because table structure can change. A primary key that is auto-numbered is usually left out and generated by the database. Inserting a duplicate primary key or a value of the wrong type fails because of constraints. Always check commas, quotes and the closing bracket.',
      [
        'INSERT INTO Students (StudentID, FirstName, LastName, YearGroup) VALUES (101, \'Amir\', \'Khan\', 11); adds one student.',
        'INSERT INTO Courses (CourseID, Title, Level) VALUES (\'CS1\', \'Computer Science\', \'GCSE\'); adds a course with text values in quotes.',
        'INSERT INTO Enrolments (StudentID, CourseID, Grade) VALUES (101, \'CS1\', NULL); inserts an enrolment with no grade yet.'
      ],
      [
        ['INSERT INTO', 'SQL statement that adds a new record to a table.'],
        ['VALUES', 'SQL keyword followed by the list of values to insert, matching the field list order.'],
        ['constraint', 'A rule on a field, such as unique or not empty, that inserted data must satisfy.'],
        ['NULL', 'A value meaning no data or unknown, used for empty fields such as an ungraded result.']
      ],
      [
        ['Which SQL statement adds a record?', 'INSERT INTO;insert;insert into', 'INSERT INTO adds a new row to a table.', 'Insert data.'],
        ['Which keyword introduces the list of values?', 'VALUES;values', 'VALUES gives the data to insert, matching the field list.', 'The values.'],
        ['Do numbers need quotes in SQL?', 'no', 'Numbers are written without quotes; text needs single quotes.', 'Only text needs quotes.'],
        ['Must field names and values be in the same order?', 'yes', 'Each value is inserted into the field at the same position, so orders must match.', 'Position by position.']
      ],
      [
        ['How many values are needed to insert a record into a table with 5 fields?', 5, 'One value per listed field, so 5 values.', 0, '5', 'One per field.'],
        ['A table has 12 existing records and you insert 3 more. How many records are there now?', 15, '12 + 3 = 15 records.', 0, '15', 'Add the new records.']
      ],
      ['Which SQL statement correctly adds a new student named Mia in Year 10?', ['INSERT INTO Students (FirstName, YearGroup) VALUES (\'Mia\', 10);', 'INSERT Students VALUES (Mia, 10);', 'ADD INTO Students (FirstName, YearGroup) VALUES (Mia, 10);', 'SELECT FirstName, YearGroup FROM Students VALUES (\'Mia\', 10);'], 0, 'INSERT INTO with the field list and VALUES uses quotes for the text \'Mia\' and no quotes for the number 10.', 'Text in quotes, number without quotes.'],
      {
        p: 'Write and explain an SQL statement to add a new course with CourseID CS2, Title "Web Design" and Level GCSE.',
        kp: [
          ['uses INSERT INTO Courses and a field list', ['insert into courses', 'insert into courses (courseid']],
          ['uses VALUES keyword', ['values']],
          ['text values in single quotes', ["'cs2'", "'web design'", "'gcse'", 'single quotes']],
          ['correct order and parentheses/semicolon', ['cs2', 'web design', 'gcse']]
        ], min: 3,
        model: 'INSERT INTO Courses (CourseID, Title, Level) VALUES (\'CS2\', \'Web Design\', \'GCSE\'); The field list gives the columns in order and VALUES supplies one value for each column, with text in single quotes.',
        w: 'Use INSERT INTO Courses (fields) VALUES (...), quote text and keep matching order.',
        h: "INSERT INTO Courses (CourseID, Title, Level) VALUES ('CS2', 'Web Design', 'GCSE');"
      })
    ,
    L('sql-update', '3.7.2', 'core',
      'SQL: changing records with UPDATE',
      'Write SQL UPDATE statements using SET and WHERE to change existing records safely.',
      'UPDATE changes existing values in one or more records of a table. The syntax is UPDATE TableName SET field1 = value1, field2 = value2 WHERE condition;. SET lists each field and its new value, separated by commas. The WHERE clause chooses which records to change; for example, WHERE StudentID = 101 changes only that student. If you omit WHERE, every record in the table is updated, which is a common and dangerous mistake. You can update several fields at once in one SET clause and use conditions such as AND. Text values use single quotes, numbers do not, and primary key values should rarely be changed because other tables may refer to them as foreign keys.',
      [
        'UPDATE Students SET YearGroup = 11 WHERE StudentID = 101; moves student 101 into Year 11.',
        'UPDATE Courses SET Title = \'Python Basics\', Level = \'KS4\' WHERE CourseID = \'CS2\'; updates two fields in one record.',
        'UPDATE Results SET Grade = NULL WHERE Grade = \'U\'; clears ungraded marks; omitting WHERE would clear every grade.'
      ],
      [
        ['UPDATE', 'SQL statement that changes existing values in one or more records of a table.'],
        ['SET', 'SQL clause in UPDATE that lists fields and their new values.'],
        ['WHERE in UPDATE', 'The condition that limits which rows are changed; without it, all rows change.'],
        ['omitting WHERE', 'A dangerous error that updates every record in the table.']
      ],
      [
        ['Which SQL statement changes existing data?', 'UPDATE;update', 'UPDATE modifies existing records in a table.', 'Update data.'],
        ['Which clause gives the new values?', 'SET;set', 'SET lists each field and its new value.', 'Set new values.'],
        ['What happens if UPDATE has no WHERE clause?', 'every record is changed;all rows updated;all records change', 'Without WHERE, every row in the table is updated.', 'Everything changes.'],
        ['Which clause limits which rows are updated?', 'WHERE;where', 'WHERE specifies the condition rows must meet to be changed.', 'Filter the rows.']
      ],
      [
        ['A class has 30 students. An UPDATE without WHERE changes YearGroup for all of them; a correct UPDATE changes 5. How many students were changed by mistake?', 25, '30 - 5 = 25 students changed by mistake.', 0, '25', 'Subtract the intended 5 from 30.'],
        ['An UPDATE changes 3 records and another changes 2 records. How many records were updated in total?', 5, '3 + 2 = 5 records.', 0, '5', 'Add the counts.']
      ],
      ['Which SQL statement correctly changes student 101\'s YearGroup to 12?', ['UPDATE Students SET YearGroup = 12 WHERE StudentID = 101;', 'UPDATE Students WHERE StudentID = 101 SET YearGroup = 12;', 'SET Students YearGroup = 12 WHERE StudentID = 101;', 'SELECT YearGroup = 12 FROM Students WHERE StudentID = 101;'], 0, 'UPDATE names the table, SET gives the new value and WHERE targets only student 101.', 'UPDATE table SET field = value WHERE condition.'],
      {
        p: 'Explain the purpose of SET and WHERE in an UPDATE statement and write a query to change student 101\'s YearGroup to 11.',
        kp: [
          ['SET gives the fields and new values', ['set', 'new values', 'fields and values', 'change to']],
          ['WHERE chooses which records are updated', ['where', 'which records', 'condition', 'limits']],
          ['query uses UPDATE Students SET YearGroup = 11', ['update students set yeargroup = 11', 'update students set yeargroup=11']],
          ['query has WHERE StudentID = 101', ['where studentid = 101', 'where studentid=101']]
        ], min: 3,
        model: 'SET gives the fields and their new values, while WHERE chooses which records are changed so other rows are not affected. The query is: UPDATE Students SET YearGroup = 11 WHERE StudentID = 101;',
        w: 'State both clauses and write UPDATE Students SET YearGroup = 11 WHERE StudentID = 101;',
        h: 'SET new value, WHERE chooses the row.'
      })
    ,
    L('sql-delete', '3.7.2', 'core',
      'SQL: removing records with DELETE FROM',
      'Write SQL DELETE FROM statements with a WHERE condition and explain the effect of deleting data.',
      'DELETE FROM removes rows from a table. The syntax is DELETE FROM TableName WHERE condition;. The WHERE clause chooses which rows to remove, such as WHERE StudentID = 101. If WHERE is omitted, every row in the table is deleted, leaving an empty table; the table structure remains. To empty a table safely in exams, always include a WHERE condition unless the question asks to delete all records. Deleted rows are removed permanently (unless backed up) and foreign key constraints may prevent deleting a record that other tables refer to, or may cascade the deletion. DELETE removes data (rows); UPDATE changes values and DROP TABLE removes the whole table structure, so do not confuse them.',
      [
        'DELETE FROM Students WHERE StudentID = 101; deletes only student 101\'s record.',
        'DELETE FROM Enrolments WHERE Grade IS NULL; removes enrolments with no grade.',
        'DELETE FROM Students; with no WHERE deletes every student row but keeps the Students table itself.'
      ],
      [
        ['DELETE FROM', 'SQL statement that removes rows from a table; the table structure remains.'],
        ['WHERE in DELETE', 'The condition that selects which rows to delete; without it all rows are removed.'],
        ['DROP TABLE', 'SQL command that removes an entire table including its structure, unlike DELETE.'],
        ['foreign key constraint', 'A rule that can prevent deleting a row that other tables reference or cascade the deletion.']
      ],
      [
        ['Which SQL statement removes rows?', 'DELETE FROM;delete from;DELETE', 'DELETE FROM removes rows from a table.', 'Delete data.'],
        ['What happens if DELETE has no WHERE?', 'all rows are deleted;every record removed;table is empty', 'Without WHERE, every row is deleted and the table becomes empty.', 'Everything is removed.'],
        ['Does DELETE remove the table itself?', 'no', 'DELETE removes rows; the table structure remains.', 'Only the rows go.'],
        ['Which command removes a whole table structure?', 'DROP TABLE;drop table', 'DROP TABLE removes the table and its structure.', 'Drop it.']
      ],
      [
        ['A table has 25 records. DELETE with WHERE removes 4. How many records remain?', 21, '25 - 4 = 21 records remain.', 0, '21', 'Subtract deleted rows.'],
        ['A table has 10 rows and DELETE FROM Table; runs without WHERE. How many rows remain?', 0, 'All rows are deleted, leaving 0 rows.', 0, '0', 'No WHERE deletes everything.']
      ],
      ['Which SQL statement deletes only the student with StudentID 101?', ['DELETE FROM Students WHERE StudentID = 101;', 'DELETE Students WHERE StudentID = 101;', 'DELETE FROM Students;', 'REMOVE FROM Students WHERE StudentID = 101;'], 0, 'DELETE FROM names the table and WHERE targets only student 101.', 'DELETE FROM table WHERE condition;'],
      {
        p: 'Explain what DELETE FROM does and why a WHERE clause is important. Write a query to delete student 101.',
        kp: [
          ['DELETE FROM removes rows/records', ['removes rows', 'deletes rows', 'removes records', 'deletes records', 'removes data']],
          ['WHERE selects which rows to delete', ['where', 'which rows', 'condition', 'specific']],
          ['without WHERE all rows are deleted', ['all rows', 'every row', 'all records', 'empty table', 'everything']],
          ['query DELETE FROM Students WHERE StudentID = 101;', ['delete from students where studentid = 101', 'delete from students where studentid=101']]
        ], min: 3,
        model: 'DELETE FROM removes records (rows) from a table. The WHERE clause selects which rows to delete; without it, every record in the table is deleted. The query is: DELETE FROM Students WHERE StudentID = 101;',
        w: 'Describe row removal, the purpose of WHERE and give the query.',
        h: 'DELETE FROM Students WHERE StudentID = 101;'
      })
  ];
});
