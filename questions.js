const questions = [
    {
        question: "In this code it will get the name of what row?<br>$query = mysql_query('SELECT name FROM tblinfo');<br>$fetch = mysql_result($query, 2);",
        choices: ["4th", "3rd", "2nd", "1st"],
        answer: "3rd"
    },
    {
        question: "Complete the syntax: $_FILES ( ) (\"index\"]",
        choices: ["size", "type", "name", "file"],
        answer: "file"
    },
    {
        question: "Syntax for opening a file",
        choices: ["fopen(\"file\",\"mode\")", "openf(\"file\",\"mode\")", "fileopen(\"file\",\"mode\")", "openfile(\"file\",\"mode\")"],
        answer: "fopen(\"file\",\"mode\")"
    },
    {
        question: "Complete the syntax: move_upload_file(, new location);",
        choices: ["Type", "Size", "File", "location"],
        answer: "File"
    },
    {
        question: "Complete the syntax: mysql_result($result_query, ________, field)",
        choices: ["Name", "Type", "Row", "Column"],
        answer: "Row"
    },
    {
        question: "The name of the temporary copy of the file stored on the server",
        choices: ["name_temp", "tempo_name", "tmp_name", "name_temporary"],
        answer: "tmp_name"
    },
    {
        question: "Syntax to open a file for appending",
        choices: ["openfile(\"test.txt\",\"a\")", "fileopen(\"test.txt\",\"a\")", "fopen(\"test.txt\",\"a\")", "openf(\"test.txt\",\"a\")"],
        answer: "fopen(\"test.txt\",\"a\")"
    },
    {
        question: "Use to read a file per character",
        choices: ["fcahrget()", "fgetc()", "getfc()", "charget()"],
        answer: "fgetc()"
    },
    {
        question: "SQL command that will get the sum of a specified field",
        choices: ["ADD", "SUMMATION", "SUM", "PLUS"],
        answer: "SUM"
    },
    {
        question: "Syntax to open a file for reading",
        choices: ["fopen(\"test.txt\",\"r\")", "fileopen(\"test.txt\",\"r\")", "openf(\"test.txt\",\"r\")", "openfile(\"test.txt\",\"r\")"],
        answer: "fopen(\"test.txt\",\"r\")"
    },
    {
        question: "SELECT MIN with mysql_result then echo: code validity",
        choices: ["Valid", "Invalid"],
        answer: "Valid"
    },
    {
        question: "SELECT MIN with mysql_fetch_array then echo $fetch[0]: validity",
        choices: ["Valid", "Invalid"],
        answer: "Valid"
    },
    {
        question: "Syntax to read a file per character",
        choices: ["fgetc(\"$file\")", "charget(\"$file\")", "getfc(\"$file\")", "fcahrget(\"$file\")"],
        answer: "fgetc(\"$file\")"
    },
    {
        question: "Checking if it is a file",
        choices: ["file_valid()", "file_check()", "is_file()", "check_file()"],
        answer: "is_file()"
    },
    {
        question: "Syntax for removing an existing file",
        choices: ["drop(\"myfile.txt\")", "unlink(\"myfile.txt\")", "delete(\"myfile.txt\")", "remove(\"myfile.txt\")"],
        answer: "unlink(\"myfile.txt\")"
    },
    {
        question: "In creating a file, if the file already exists, its contents won't be disturbed",
        choices: ["False", "True"],
        answer: "False"
    },
    {
        question: "Syntax to read a line from a file",
        choices: ["getsl(\"$file\",1024)", "fgets(\"$file\",1024)", "Igets(\"$file\",1024)", "getsf(\"$file\",1024)"],
        answer: "fgets(\"$file\",1024)"
    },
    {
        question: "Before removing or deleting files you need to indicate the extension filename",
        choices: ["True", "False"],
        answer: "True"
    },
    {
        question: "Complete the syntax: $_FILES[\"file\"][",
        choices: ["type", "name", "index", "size"],
        answer: "name"
    },
    {
        question: "Function accepts a file resource and a string then writes the string",
        choices: ["filewrite()", "fwrite()", "writef()", "writefile()"],
        answer: "fwrite()"
    },
    {
        question: "Other command for fwrite()",
        choices: ["fileput()", "putfile()", "fputs()", "putsf()"],
        answer: "fputs()"
    },
    {
        question: "Array used to upload files",
        choices: ["$_FILEUP", "$_FILES", "$_UPFILE", "$_UFILE"],
        answer: "$_FILES"
    },
    {
        question: "Use to tell the last line/end of a file",
        choices: ["endoffile()", "lastfile()", "lastline()", "feof()"],
        answer: "feof()"
    },
    {
        question: "The name or offset of the field being retrieved",
        choices: ["$result_query", "Field", "Table", "Row"],
        answer: "Field"
    },
    {
        question: "The result resource returned by mysql_query()",
        choices: ["Table", "$result_query", "Row", "Field"],
        answer: "$result_query"
    },
    {
        question: "Function to save permanently the uploaded file",
        choices: ["save_uploaded_file()", "upload_file()", "save_file()", "move_uploaded_file()"],
        answer: "move_uploaded_file()"
    },
    {
        question: "Checking the file status if readable",
        choices: ["is_readable()", "is_read()", "check_read()", "check_readable()"],
        answer: "is_readable()"
    },
    {
        question: "mysql_num_rows() is only valid for SELECT/SHOW result sets",
        choices: ["False", "True"],
        answer: "True"
    },
    {
        question: "A function used to remove an existing file",
        choices: ["drop()", "unlink()", "delete()", "remove()"],
        answer: "unlink()"
    },
    {
        question: "Retrieves the contents of one cell from a MySQL result set",
        choices: ["mysql_query()", "mysql_result()", "mysql_fetch_array()", "mysql_fetch()"],
        answer: "mysql_result()"
    },
    {
        question: "Use to read a specified set of characters in a file",
        choices: ["fread()", "cread()", "readf()", "sread()"],
        answer: "fread()"
    },
    {
        question: "Checking the file status if executable",
        choices: ["check_executable()", "is_execute()", "check_execute()", "is_executable()"],
        answer: "is_executable()"
    },
    {
        question: "is used to open a file for reading, writing or appending",
        choices: ["fileopen()", "fopen()", "openfile()", "openf()"],
        answer: "fopen()"
    },
    {
        question: "To save permanently the uploaded file, move_uploaded_file returns TRUE/FALSE",
        choices: ["True", "False"],
        answer: "True"
    },
    {
        question: "mysql_rows() get the number of affected rows...",
        choices: ["False", "True"],
        answer: "False"
    },
    {
        question: "Syntax for attempts to create an empty file",
        choices: ["create(\"$file\")", "touch(\"$file\")", "attempt(\"$file\")", "empty(\"$file\")"],
        answer: "touch(\"$file\")"
    },
    {
        question: "Determining the file size",
        choices: ["filesize_check()", "filesize()", "is_filesize()", "check_filesize()"],
        answer: "filesize()"
    },
    {
        question: "Checking for file existence",
        choices: ["exists_file()", "file_exists()", "check_file()", "file_check()"],
        answer: "file_exists()"
    },
    {
        question: "The row number from the result that's being retrieved. Row numbers start at 0.",
        choices: ["Table", "Field", "$result_query", "Row"],
        answer: "Row"
    },
    {
        question: "get the number of affected rows by the last query",
        choices: ["mysql_rows()", "mysql_affected()", "mysql_rows_affected()", "mysql_affected_rows()"],
        answer: "mysql_affected_rows()"
    },
    {
        question: "mysql_result() retrieves the contents of one cell from a MySQL result set",
        choices: ["False", "True"],
        answer: "True"
    },
    {
        question: "Checking the file status if writable",
        choices: ["check_write()", "is_write()", "is_writable()", "check_writable()"],
        answer: "is_writable()"
    },
    {
        question: "Syntax: mysql_result(...)",
        choices: ["mysql_fetch(($result_query,row, field)", "mysql_result($result_query, row, field)", "mysql_query(($result_query,row, field)", "mysql_fetch_array(($result_query,row,field)"],
        answer: "mysql_result($result_query, row, field)"
    },
    {
        question: "retrieves the number of rows from a result set",
        choices: ["mysql_rows()", "mysql_num_rows()", "mysql_rows_num()", "mysql_number_rows()"],
        answer: "mysql_num_rows()"
    },
    {
        question: "SELECT MAX with mysql_fetch_array then echo $fetch['MAX(tuition)'] validity",
        choices: ["Valid", "Invalid"],
        answer: "Valid"
    },
    {
        question: "SELECT MIN with mysql_fetch_array then echo $fetch['MIN(tuition)'] validity",
        choices: ["Invalid", "Valid"],
        answer: "Valid"
    }
];