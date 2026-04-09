// ===== CHALLENGE DATA =====
const CHALLENGES = {
  beginner: [
    {
      id: 'b1',
      type: 'spot',
      title: 'Say Hello!',
      description: 'This code should print "Hello, World!" but there\'s a bug on one line. Click the line with the problem!',
      concept: 'Strings need matching quotes',
      code: [
        'message = "Hello, World!',
        'print(message)'
      ],
      bugLine: 0,
      hint: 'Look carefully at the quotation marks...',
      explanation: 'The string <strong>"Hello, World!</strong> is missing its closing quotation mark. Every string must start and end with a matching quote: <code>"Hello, World!"</code>'
    },
    {
      id: 'b2',
      type: 'fix',
      title: 'Counting Apples',
      description: 'We want to print how many apples we have, but the code has an error. Pick the fix!',
      concept: 'Variable names must match exactly',
      code: [
        'apples = 5',
        'print("I have " + apple + " apples")'
      ],
      bugLine: 1,
      options: [
        { text: 'Change <code>apple</code> to <code>apples</code>', correct: true },
        { text: 'Change <code>apples = 5</code> to <code>apple = 5</code>', correct: false },
        { text: 'Remove the <code>+</code> signs', correct: false },
        { text: 'Add more quotation marks', correct: false }
      ],
      hint: 'Compare the variable name on line 1 with line 2...',
      explanation: 'We created a variable called <strong>apples</strong> but tried to use <strong>apple</strong> (without the "s"). Variable names must match exactly, including spelling!'
    },
    {
      id: 'b3',
      type: 'predict',
      title: 'What Gets Printed?',
      description: 'Read the code carefully. What will appear on screen?',
      concept: 'Variables store and update values',
      code: [
        'x = 10',
        'x = x + 5',
        'print(x)'
      ],
      options: [
        { text: '<code>10</code>', correct: false },
        { text: '<code>15</code>', correct: true },
        { text: '<code>x + 5</code>', correct: false },
        { text: '<code>5</code>', correct: false }
      ],
      hint: 'Line 2 takes the old value of x and adds 5 to it...',
      explanation: 'First, <strong>x</strong> is set to 10. Then <strong>x = x + 5</strong> means "take the current value of x (10), add 5, and store the result (15) back in x." So <strong>15</strong> is printed!'
    },
    {
      id: 'b4',
      type: 'spot',
      title: 'Color Mixer',
      description: 'This code should combine two colors into a list. Find the buggy line!',
      concept: 'Lists use square brackets [ ]',
      code: [
        'color1 = "red"',
        'color2 = "blue"',
        'mix = (color1, color2)',
        'print(mix)'
      ],
      bugLine: 2,
      hint: 'What kind of brackets do lists use?',
      explanation: 'To create a list in Python, we need <strong>square brackets [ ]</strong>, not parentheses ( ). The fix is: <code>mix = [color1, color2]</code>'
    },
    {
      id: 'b5',
      type: 'fix',
      title: 'Broken Print',
      description: 'Something is wrong with this print statement. Can you fix it?',
      concept: 'Functions need parentheses ( )',
      code: [
        'name = "Alex"',
        'print "Hello, " + name'
      ],
      bugLine: 1,
      options: [
        { text: 'Add parentheses: <code>print("Hello, " + name)</code>', correct: true },
        { text: 'Remove the quotes around "Hello, "', correct: false },
        { text: 'Change <code>+</code> to <code>,</code>', correct: false },
        { text: 'Add a semicolon at the end', correct: false }
      ],
      hint: 'The print function needs something around its contents...',
      explanation: '<strong>print</strong> is a function, and functions need <strong>parentheses</strong> around their arguments. The correct syntax is <code>print("Hello, " + name)</code>.'
    },
    {
      id: 'b6',
      type: 'predict',
      title: 'True or False?',
      description: 'What does this code print?',
      concept: 'Comparison operators return True or False',
      code: [
        'age = 8',
        'is_teenager = age > 12',
        'print(is_teenager)'
      ],
      options: [
        { text: '<code>True</code>', correct: false },
        { text: '<code>False</code>', correct: true },
        { text: '<code>8</code>', correct: false },
        { text: '<code>Error</code>', correct: false }
      ],
      hint: 'Is 8 greater than 12?',
      explanation: 'The expression <strong>age > 12</strong> checks "is 8 greater than 12?" The answer is <strong>no</strong>, so <code>is_teenager</code> becomes <strong>False</strong>.'
    },
    {
      id: 'b7',
      type: 'spot',
      title: 'Pet Counter',
      description: 'This code should count total pets, but has a mistake. Find it!',
      concept: 'Use + for addition, not commas',
      code: [
        'cats = 3',
        'dogs = 2',
        'total = cats, dogs',
        'print("Total pets: " + total)'
      ],
      bugLine: 2,
      hint: 'How do you add two numbers together?',
      explanation: 'To add numbers, use the <strong>+ operator</strong>, not a comma. A comma creates a tuple (pair), not a sum. The fix: <code>total = cats + dogs</code>'
    },
    {
      id: 'b8',
      type: 'fix',
      title: 'Loop Trouble',
      description: 'This loop should print numbers 1 through 3, but something is off.',
      concept: 'range() stops before the end number',
      code: [
        'for i in range(1, 3):',
        '    print(i)'
      ],
      bugLine: 0,
      options: [
        { text: 'Change <code>range(1, 3)</code> to <code>range(1, 4)</code>', correct: true },
        { text: 'Change <code>range(1, 3)</code> to <code>range(0, 3)</code>', correct: false },
        { text: 'Remove the colon <code>:</code>', correct: false },
        { text: 'Change <code>print(i)</code> to <code>print(1, 2, 3)</code>', correct: false }
      ],
      hint: 'range(1, 3) gives you 1 and 2 — it stops BEFORE 3...',
      explanation: '<strong>range(1, 3)</strong> produces 1 and 2 — it stops <em>before</em> the second number. To include 3, we need <code>range(1, 4)</code>. This is a super common gotcha!'
    },
    {
      id: 'b9',
      type: 'spot',
      title: 'If Statement',
      description: 'This should print "Big number!" for numbers over 100. Find the bug!',
      concept: 'If statements need a colon at the end',
      code: [
        'number = 150',
        'if number > 100',
        '    print("Big number!")'
      ],
      bugLine: 1,
      hint: 'What punctuation does an if statement need at the end?',
      explanation: 'In Python, <strong>if statements must end with a colon <code>:</code></strong>. The correct line is: <code>if number > 100:</code>'
    },
    {
      id: 'b10',
      type: 'predict',
      title: 'String Repeat',
      description: 'What does this code output?',
      concept: 'Multiplying a string repeats it',
      code: [
        'word = "ha"',
        'laugh = word * 3',
        'print(laugh)'
      ],
      options: [
        { text: '<code>ha 3</code>', correct: false },
        { text: '<code>hahaha</code>', correct: true },
        { text: '<code>ha * 3</code>', correct: false },
        { text: '<code>Error</code>', correct: false }
      ],
      hint: 'When you multiply a string by a number...',
      explanation: 'In Python, <strong>multiplying a string by a number repeats it!</strong> <code>"ha" * 3</code> gives us <strong>"hahaha"</strong>. This works with any string and any number.'
    }
  ],

  intermediate: [
    {
      id: 'i1',
      type: 'spot',
      title: 'Infinite Loop',
      description: 'This code is supposed to count from 1 to 5, but it will run forever! Find why.',
      concept: 'While loops need their condition to eventually become false',
      code: [
        'count = 1',
        'while count <= 5:',
        '    print(count)',
        '    count = count'
      ],
      bugLine: 3,
      hint: 'What should happen to count each time through the loop?',
      explanation: '<strong>count = count</strong> doesn\'t change anything — count stays at 1 forever! It should be <code>count = count + 1</code> so the loop eventually reaches 6 and stops.'
    },
    {
      id: 'i2',
      type: 'fix',
      title: 'List Index Oops',
      description: 'We want to get the last fruit from the list, but this crashes. Fix it!',
      concept: 'List indices start at 0',
      code: [
        'fruits = ["apple", "banana", "cherry"]',
        'last = fruits[3]',
        'print(last)'
      ],
      bugLine: 1,
      options: [
        { text: 'Change <code>fruits[3]</code> to <code>fruits[2]</code>', correct: true },
        { text: 'Change <code>fruits[3]</code> to <code>fruits[4]</code>', correct: false },
        { text: 'Add another fruit to the list', correct: false },
        { text: 'Change <code>fruits[3]</code> to <code>fruits[-2]</code>', correct: false }
      ],
      hint: 'If a list has 3 items and starts counting at 0, what is the last index?',
      explanation: 'Lists start counting at <strong>index 0</strong>. A list with 3 items has indices 0, 1, and 2. <code>fruits[3]</code> is out of bounds! Use <code>fruits[2]</code> or <code>fruits[-1]</code> to get the last item.'
    },
    {
      id: 'i3',
      type: 'predict',
      title: 'Nested Conditions',
      description: 'Trace through this code carefully. What prints?',
      concept: 'Nested if/else follows one path',
      code: [
        'score = 75',
        'if score >= 90:',
        '    grade = "A"',
        'elif score >= 70:',
        '    grade = "B"',
        'else:',
        '    grade = "C"',
        'print(grade)'
      ],
      options: [
        { text: '<code>A</code>', correct: false },
        { text: '<code>B</code>', correct: true },
        { text: '<code>C</code>', correct: false },
        { text: '<code>A</code> and <code>B</code>', correct: false }
      ],
      hint: '75 is not >= 90, so skip the first block. Is 75 >= 70?',
      explanation: 'Score is 75. Is 75 >= 90? No. Is 75 >= 70? <strong>Yes!</strong> So grade = "B" and we skip the else. Only <strong>one branch</strong> of an if/elif/else runs.'
    },
    {
      id: 'i4',
      type: 'spot',
      title: 'Function Fumble',
      description: 'This function should return the area of a rectangle, but it doesn\'t work right.',
      concept: 'Return sends a value back from a function',
      code: [
        'def area(width, height):',
        '    result = width * height',
        '    print(result)',
        '',
        'my_area = area(5, 3)',
        'print("Area is: " + str(my_area))'
      ],
      bugLine: 2,
      hint: 'The function prints the result, but does it send it back?',
      explanation: 'The function uses <strong>print()</strong> instead of <strong>return</strong>. Print shows a value on screen but doesn\'t send it back. Line 3 should be <code>return result</code> so <code>my_area</code> gets the value 15.'
    },
    {
      id: 'i5',
      type: 'fix',
      title: 'Equality Mix-up',
      description: 'This should check if the password is correct, but it has a subtle bug.',
      concept: '= assigns, == compares',
      code: [
        'password = "secret123"',
        'if password = "secret123":',
        '    print("Access granted!")'
      ],
      bugLine: 1,
      options: [
        { text: 'Change <code>=</code> to <code>==</code> in the if statement', correct: true },
        { text: 'Add quotes around secret123', correct: false },
        { text: 'Remove the colon at the end', correct: false },
        { text: 'Change <code>password</code> to <code>Password</code>', correct: false }
      ],
      hint: 'There are two different symbols: one for setting a value and one for checking...',
      explanation: '<strong>Single = is for assigning</strong> a value. <strong>Double == is for comparing</strong> values. In an if statement, you want to compare, so use <code>if password == "secret123":</code>'
    },
    {
      id: 'i6',
      type: 'predict',
      title: 'Loop Accumulator',
      description: 'What number does this code print at the end?',
      concept: 'Loops can build up a total',
      code: [
        'total = 0',
        'for num in [2, 4, 6]:',
        '    total = total + num',
        'print(total)'
      ],
      options: [
        { text: '<code>6</code>', correct: false },
        { text: '<code>12</code>', correct: true },
        { text: '<code>2</code>', correct: false },
        { text: '<code>0</code>', correct: false }
      ],
      hint: 'Walk through each step: 0+2=2, then 2+4=?, then...?',
      explanation: 'The loop adds each number to total: <strong>0 + 2 = 2</strong>, then <strong>2 + 4 = 6</strong>, then <strong>6 + 6 = 12</strong>. The final total is <strong>12</strong>. This pattern is called an "accumulator."'
    },
    {
      id: 'i7',
      type: 'spot',
      title: 'Scope Trouble',
      description: 'This code should use a greeting function, but something goes wrong.',
      concept: 'Variables inside functions are local',
      code: [
        'def set_greeting():',
        '    message = "Hello!"',
        '',
        'set_greeting()',
        'print(message)'
      ],
      bugLine: 4,
      hint: 'Where was "message" created? Can code outside the function see it?',
      explanation: 'The variable <strong>message</strong> was created <em>inside</em> the function, so it only exists there. Code outside can\'t see it. The function should <code>return message</code>, and line 5 should use the returned value.'
    },
    {
      id: 'i8',
      type: 'fix',
      title: 'String to Number',
      description: 'We\'re asking the user for their age, but the math doesn\'t work.',
      concept: 'Input returns a string, not a number',
      code: [
        'age = input("How old are you? ")',
        'next_year = age + 1',
        'print("Next year you will be " + str(next_year))'
      ],
      bugLine: 1,
      options: [
        { text: 'Wrap age in <code>int()</code>: <code>next_year = int(age) + 1</code>', correct: true },
        { text: 'Change <code>+ 1</code> to <code>+ "1"</code>', correct: false },
        { text: 'Remove <code>str()</code> from line 3', correct: false },
        { text: 'Change <code>input</code> to <code>number_input</code>', correct: false }
      ],
      hint: 'The input() function always returns text, even if you type a number...',
      explanation: '<strong>input()</strong> always returns a <strong>string</strong> (text). You can\'t add a number to a string! Use <code>int(age)</code> to convert the text "8" into the number 8 before doing math.'
    },
    {
      id: 'i9',
      type: 'spot',
      title: 'Dictionary Key Error',
      description: 'We\'re trying to read from a dictionary, but one line will crash.',
      concept: 'Dictionary keys must exist or use .get()',
      code: [
        'student = {"name": "Mia", "grade": "A"}',
        'print(student["name"])',
        'print(student["age"])'
      ],
      bugLine: 2,
      hint: 'Check what keys actually exist in the dictionary...',
      explanation: 'The dictionary only has <strong>"name"</strong> and <strong>"grade"</strong> keys. Trying to access <strong>"age"</strong> causes a KeyError crash! Use <code>student.get("age", "unknown")</code> for safety.'
    },
    {
      id: 'i10',
      type: 'predict',
      title: 'List Slicing',
      description: 'What does this code print?',
      concept: 'Slicing extracts part of a list',
      code: [
        'letters = ["a", "b", "c", "d", "e"]',
        'piece = letters[1:4]',
        'print(piece)'
      ],
      options: [
        { text: '<code>["a", "b", "c", "d"]</code>', correct: false },
        { text: '<code>["b", "c", "d"]</code>', correct: true },
        { text: '<code>["b", "c", "d", "e"]</code>', correct: false },
        { text: '<code>["a", "b", "c"]</code>', correct: false }
      ],
      hint: 'Slicing starts at the first index and stops BEFORE the second...',
      explanation: '<strong>letters[1:4]</strong> takes items at index 1, 2, and 3 (stops <em>before</em> 4). That gives us <strong>["b", "c", "d"]</strong>. Slicing works just like range — the end is exclusive!'
    }
  ],

  advanced: [
    {
      id: 'a1',
      type: 'spot',
      title: 'Mutable Default Trap',
      description: 'This function has a sneaky bug that causes items to pile up between calls!',
      concept: 'Mutable default arguments are shared between calls',
      code: [
        'def add_item(item, basket=[]):',
        '    basket.append(item)',
        '    return basket',
        '',
        'print(add_item("apple"))',
        'print(add_item("banana"))'
      ],
      bugLine: 0,
      hint: 'The default list is created once when the function is defined, not each time it\'s called...',
      explanation: 'The default <strong>basket=[]</strong> is created once and <strong>shared across all calls</strong>. The second call sees ["apple"] already in the basket! Fix: use <code>basket=None</code> and create a new list inside the function.'
    },
    {
      id: 'a2',
      type: 'fix',
      title: 'Off-by-One',
      description: 'This function checks if a year is a leap year, but gets some years wrong.',
      concept: 'Complex conditions need careful logic',
      code: [
        'def is_leap_year(year):',
        '    if year % 4 == 0:',
        '        return True',
        '    return False'
      ],
      bugLine: 1,
      options: [
        { text: 'Also check <code>year % 100 != 0 or year % 400 == 0</code>', correct: true },
        { text: 'Change <code>% 4</code> to <code>% 2</code>', correct: false },
        { text: 'Change <code>==</code> to <code>!=</code>', correct: false },
        { text: 'Add <code>elif year % 5 == 0</code>', correct: false }
      ],
      hint: '1900 is divisible by 4 but is NOT a leap year. Why?',
      explanation: 'Leap years are divisible by 4, <strong>except</strong> centuries (divisible by 100), <strong>unless</strong> also divisible by 400. So 2000 is a leap year, but 1900 is not. Real-world rules are tricky!'
    },
    {
      id: 'a3',
      type: 'predict',
      title: 'List Comprehension',
      description: 'What does this one-liner produce?',
      concept: 'List comprehensions build new lists',
      code: [
        'nums = [1, 2, 3, 4, 5, 6]',
        'evens = [n * n for n in nums if n % 2 == 0]',
        'print(evens)'
      ],
      options: [
        { text: '<code>[2, 4, 6]</code>', correct: false },
        { text: '<code>[4, 16, 36]</code>', correct: true },
        { text: '<code>[1, 4, 9, 16, 25, 36]</code>', correct: false },
        { text: '<code>[1, 9, 25]</code>', correct: false }
      ],
      hint: 'First filter: which numbers are even? Then square each one...',
      explanation: 'The comprehension filters for even numbers (2, 4, 6) then squares each: <strong>2*2=4, 4*4=16, 6*6=36</strong>. Result: <strong>[4, 16, 36]</strong>. Read it as: "square of n, for each n, but only if n is even."'
    },
    {
      id: 'a4',
      type: 'spot',
      title: 'Shallow Copy Surprise',
      description: 'Changing the copy also changes the original! Find why.',
      concept: 'Nested lists are not deep copied',
      code: [
        'original = [[1, 2], [3, 4]]',
        'copy = original.copy()',
        'copy[0].append(99)',
        'print(original)'
      ],
      bugLine: 1,
      hint: '.copy() only copies the outer list, not the inner lists...',
      explanation: '<strong>.copy()</strong> creates a <strong>shallow copy</strong> — the outer list is new, but inner lists are still the same objects. Changing copy[0] also changes original[0]! Use <code>import copy; copy.deepcopy()</code> for a true independent copy.'
    },
    {
      id: 'a5',
      type: 'fix',
      title: 'Recursion Gone Wrong',
      description: 'This factorial function crashes with a stack overflow.',
      concept: 'Recursive functions need a base case',
      code: [
        'def factorial(n):',
        '    return n * factorial(n - 1)'
      ],
      bugLine: 1,
      options: [
        { text: 'Add a base case: <code>if n <= 1: return 1</code>', correct: true },
        { text: 'Change <code>n - 1</code> to <code>n - 2</code>', correct: false },
        { text: 'Replace <code>*</code> with <code>+</code>', correct: false },
        { text: 'Add <code>return n</code> at the end', correct: false }
      ],
      hint: 'When does the function stop calling itself?',
      explanation: 'Without a <strong>base case</strong>, the function calls itself forever (factorial(0), factorial(-1), factorial(-2)...). Every recursive function needs a stopping condition: <code>if n <= 1: return 1</code>.'
    },
    {
      id: 'a6',
      type: 'predict',
      title: 'String Methods',
      description: 'What is the final value of result?',
      concept: 'Strings are immutable — methods return new strings',
      code: [
        'text = "Hello World"',
        'text.lower()',
        'text.replace("World", "Python")',
        'result = text',
        'print(result)'
      ],
      options: [
        { text: '<code>hello python</code>', correct: false },
        { text: '<code>Hello Python</code>', correct: false },
        { text: '<code>Hello World</code>', correct: true },
        { text: '<code>hello world</code>', correct: false }
      ],
      hint: 'String methods return NEW strings — they don\'t change the original...',
      explanation: 'Strings are <strong>immutable</strong> — they can\'t be changed in place. <code>.lower()</code> and <code>.replace()</code> return <strong>new</strong> strings, but we never saved them! The original <code>text</code> stays as "Hello World".'
    },
    {
      id: 'a7',
      type: 'spot',
      title: 'Boolean Logic',
      description: 'This access control check lets in people it shouldn\'t. Find the flaw.',
      concept: 'and/or logic must match the intent',
      code: [
        'age = 15',
        'has_ticket = False',
        'if age >= 18 or has_ticket:',
        '    print("Welcome in!")',
        'else:',
        '    print("Sorry, no entry.")'
      ],
      bugLine: 2,
      hint: 'Should BOTH conditions be needed, or just one?',
      explanation: 'Using <strong>or</strong> means either condition alone is enough. But the intent is that adults OR anyone with a ticket can enter. The bug is logic: if you want BOTH age >= 18 AND ticket, use <strong>and</strong>. Think carefully about what your logic actually means!'
    },
    {
      id: 'a8',
      type: 'fix',
      title: 'Class Inheritance',
      description: 'The Dog class should inherit from Animal, but barking is broken.',
      concept: 'super().__init__() initializes the parent class',
      code: [
        'class Animal:',
        '    def __init__(self, name):',
        '        self.name = name',
        '',
        'class Dog(Animal):',
        '    def __init__(self, name, breed):',
        '        self.breed = breed',
        '',
        'rex = Dog("Rex", "Labrador")',
        'print(rex.name)'
      ],
      bugLine: 6,
      options: [
        { text: 'Add <code>super().__init__(name)</code> before <code>self.breed</code>', correct: true },
        { text: 'Change <code>Dog(Animal)</code> to <code>Dog()</code>', correct: false },
        { text: 'Add <code>self.name = name</code> in Dog.__init__', correct: false },
        { text: 'Remove <code>__init__</code> from Dog', correct: false }
      ],
      hint: 'The Dog class overrides __init__ but never calls the parent\'s version...',
      explanation: 'When Dog defines its own <code>__init__</code>, it overrides Animal\'s. The parent\'s setup (setting self.name) never runs! Add <code>super().__init__(name)</code> to call the parent constructor first.'
    },
    {
      id: 'a9',
      type: 'spot',
      title: 'Closure Confusion',
      description: 'These functions should print 0, 1, 2 — but they all print 3!',
      concept: 'Closures capture variables by reference',
      code: [
        'functions = []',
        'for i in range(3):',
        '    def make_func():',
        '        return i',
        '    functions.append(make_func)',
        '',
        'for f in functions:',
        '    print(f())'
      ],
      bugLine: 3,
      hint: 'The function refers to i, but when does it actually read i\'s value?',
      explanation: 'All three functions share the <strong>same variable i</strong>. By the time we call them, the loop has ended and <strong>i is 2</strong>. Fix: use a default parameter <code>def make_func(i=i)</code> to capture the current value at each iteration.'
    },
    {
      id: 'a10',
      type: 'predict',
      title: 'Dictionary Merge',
      description: 'What does the merged dictionary look like?',
      concept: 'Later keys overwrite earlier ones in merge',
      code: [
        'defaults = {"color": "blue", "size": "M", "count": 1}',
        'custom = {"color": "red", "count": 5}',
        'merged = {**defaults, **custom}',
        'print(merged)'
      ],
      options: [
        { text: '<code>{"color": "blue", "size": "M", "count": 1}</code>', correct: false },
        { text: '<code>{"color": "red", "size": "M", "count": 5}</code>', correct: true },
        { text: '<code>{"color": "red", "count": 5}</code>', correct: false },
        { text: '<code>Error — can\'t merge with **</code>', correct: false }
      ],
      hint: 'When two dictionaries have the same key, the second one wins...',
      explanation: 'The <strong>** spread</strong> merges dictionaries. Defaults go first, then custom values <strong>overwrite</strong> matching keys. "size" only exists in defaults so it stays. "color" and "count" get custom\'s values.'
    }
  ]
};

// ===== QUESTION GENERATOR =====
function randInt(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; }
function randChoice(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function shuffleOptions(options) {
  const indexed = options.map((o, i) => ({ ...o, _origIdx: i }));
  const shuffled = shuffle(indexed);
  return shuffled.map(({ _origIdx, ...rest }) => rest);
}

const NAMES = ['Alex', 'Mia', 'Sam', 'Luna', 'Leo', 'Zoe', 'Max', 'Ruby', 'Kai', 'Nova'];
const ANIMALS = ['cat', 'dog', 'fish', 'bird', 'rabbit', 'turtle', 'hamster', 'parrot'];
const FOODS = ['pizza', 'tacos', 'pasta', 'sushi', 'cookies', 'pancakes', 'waffles', 'burgers'];
const COLORS = ['red', 'blue', 'green', 'yellow', 'purple', 'orange', 'pink', 'cyan'];
const GREETINGS = ['Hello', 'Hi there', 'Hey', 'Howdy', 'Greetings', 'Welcome'];
const ITEMS = ['apples', 'books', 'stars', 'coins', 'gems', 'points', 'stickers', 'rockets'];

const TEMPLATES = {
  beginner: [
    // Predict: simple addition
    () => {
      const a = randInt(3, 30), b = randInt(2, 20);
      const varName = randChoice(['x', 'num', 'total', 'score', 'count']);
      return {
        type: 'predict', title: 'Quick Math',
        description: 'Read the code carefully. What will appear on screen?',
        concept: 'Variables store and update values',
        code: [`${varName} = ${a}`, `${varName} = ${varName} + ${b}`, `print(${varName})`],
        options: shuffleOptions([
          { text: `<code>${a + b}</code>`, correct: true },
          { text: `<code>${a}</code>`, correct: false },
          { text: `<code>${b}</code>`, correct: false },
          { text: `<code>${a * b}</code>`, correct: false }
        ]),
        hint: `Line 2 takes the old value of ${varName} and adds ${b}...`,
        explanation: `First, <strong>${varName}</strong> is set to ${a}. Then <strong>${varName} = ${varName} + ${b}</strong> means "take ${a}, add ${b}, store ${a + b} back." So <strong>${a + b}</strong> is printed!`
      };
    },
    // Spot: missing closing quote
    () => {
      const greeting = randChoice(GREETINGS);
      const name = randChoice(NAMES);
      const msg = `${greeting}, ${name}!`;
      return {
        type: 'spot', title: 'Missing Quote',
        description: `This code should print "${msg}" but there\'s a bug. Click the buggy line!`,
        concept: 'Strings need matching quotes',
        code: [`message = "${msg}`, 'print(message)'],
        bugLine: 0,
        hint: 'Look carefully at the quotation marks...',
        explanation: `The string is missing its closing quotation mark! It should be <code>"${msg}"</code> with a quote at the end.`
      };
    },
    // Fix: variable name mismatch
    () => {
      const item = randChoice(ITEMS);
      const singular = item.slice(0, -1);
      const num = randInt(3, 15);
      return {
        type: 'fix', title: 'Name Mismatch',
        description: `We want to print how many ${item} we have, but something is wrong.`,
        concept: 'Variable names must match exactly',
        code: [`${item} = ${num}`, `print("I have " + ${singular} + " ${item}")`],
        bugLine: 1,
        options: shuffleOptions([
          { text: `Change <code>${singular}</code> to <code>${item}</code>`, correct: true },
          { text: `Change <code>${item} = ${num}</code> to <code>${singular} = ${num}</code>`, correct: false },
          { text: 'Remove the <code>+</code> signs', correct: false },
          { text: 'Add more quotation marks', correct: false }
        ]),
        hint: `Compare the variable name on line 1 with line 2...`,
        explanation: `We created <strong>${item}</strong> but tried to use <strong>${singular}</strong> (missing the "s"). Variable names must match exactly!`
      };
    },
    // Predict: string repeat
    () => {
      const word = randChoice(['ha', 'la', 'yo', 'na', 'ba', 'da', 'ho']);
      const times = randInt(2, 5);
      const result = word.repeat(times);
      return {
        type: 'predict', title: 'String Magic',
        description: 'What does this code output?',
        concept: 'Multiplying a string repeats it',
        code: [`word = "${word}"`, `laugh = word * ${times}`, 'print(laugh)'],
        options: shuffleOptions([
          { text: `<code>${result}</code>`, correct: true },
          { text: `<code>${word} ${times}</code>`, correct: false },
          { text: `<code>${word} * ${times}</code>`, correct: false },
          { text: '<code>Error</code>', correct: false }
        ]),
        hint: 'When you multiply a string by a number, it repeats...',
        explanation: `In Python, <strong>"${word}" * ${times}</strong> repeats the string ${times} times, giving <strong>"${result}"</strong>.`
      };
    },
    // Spot: missing colon on if
    () => {
      const varName = randChoice(['number', 'score', 'temperature', 'age', 'speed']);
      const val = randInt(50, 200);
      const threshold = randInt(10, val - 1);
      const msg = randChoice(['Big number!', 'Too high!', 'Over the limit!', 'Wow!', 'Amazing!']);
      return {
        type: 'spot', title: 'If Statement',
        description: `This should print "${msg}" when ${varName} is over ${threshold}. Find the bug!`,
        concept: 'If statements need a colon at the end',
        code: [`${varName} = ${val}`, `if ${varName} > ${threshold}`, `    print("${msg}")`],
        bugLine: 1,
        hint: 'What punctuation does an if statement need at the end?',
        explanation: `In Python, <strong>if statements must end with a colon <code>:</code></strong>. The correct line is: <code>if ${varName} > ${threshold}:</code>`
      };
    },
    // Fix: print without parentheses
    () => {
      const name = randChoice(NAMES);
      const greeting = randChoice(GREETINGS);
      return {
        type: 'fix', title: 'Broken Print',
        description: 'Something is wrong with this print statement. Can you fix it?',
        concept: 'Functions need parentheses ( )',
        code: [`name = "${name}"`, `print "${greeting}, " + name`],
        bugLine: 1,
        options: shuffleOptions([
          { text: `Add parentheses: <code>print("${greeting}, " + name)</code>`, correct: true },
          { text: `Remove the quotes around "${greeting}, "`, correct: false },
          { text: 'Change <code>+</code> to <code>,</code>', correct: false },
          { text: 'Add a semicolon at the end', correct: false }
        ]),
        hint: 'The print function needs something around its contents...',
        explanation: `<strong>print</strong> is a function, and functions need <strong>parentheses</strong> around their arguments.`
      };
    },
    // Predict: boolean comparison
    () => {
      const varName = randChoice(['age', 'score', 'level', 'speed', 'count']);
      const val = randInt(3, 20);
      const threshold = randInt(val + 1, 30);
      return {
        type: 'predict', title: 'True or False?',
        description: 'What does this code print?',
        concept: 'Comparison operators return True or False',
        code: [`${varName} = ${val}`, `result = ${varName} > ${threshold}`, 'print(result)'],
        options: shuffleOptions([
          { text: '<code>False</code>', correct: true },
          { text: '<code>True</code>', correct: false },
          { text: `<code>${val}</code>`, correct: false },
          { text: '<code>Error</code>', correct: false }
        ]),
        hint: `Is ${val} greater than ${threshold}?`,
        explanation: `The expression <strong>${varName} > ${threshold}</strong> asks "is ${val} greater than ${threshold}?" The answer is <strong>no</strong>, so it returns <strong>False</strong>.`
      };
    },
    // Spot: wrong brackets for list
    () => {
      const c1 = randChoice(COLORS), c2 = randChoice(COLORS.filter(c => c !== c1));
      return {
        type: 'spot', title: 'List Mix-up',
        description: 'This code should create a list of colors. Find the bug!',
        concept: 'Lists use square brackets [ ]',
        code: [`color1 = "${c1}"`, `color2 = "${c2}"`, 'mix = (color1, color2)', 'print(mix)'],
        bugLine: 2,
        hint: 'What kind of brackets do lists use?',
        explanation: 'To create a list, use <strong>square brackets [ ]</strong>, not parentheses ( ). The fix: <code>mix = [color1, color2]</code>'
      };
    },
    // Fix: range off by one
    () => {
      const end = randInt(3, 8);
      return {
        type: 'fix', title: 'Loop Trouble',
        description: `This loop should print numbers 1 through ${end}, but it stops too early.`,
        concept: 'range() stops before the end number',
        code: [`for i in range(1, ${end}):`, '    print(i)'],
        bugLine: 0,
        options: shuffleOptions([
          { text: `Change <code>range(1, ${end})</code> to <code>range(1, ${end + 1})</code>`, correct: true },
          { text: `Change <code>range(1, ${end})</code> to <code>range(0, ${end})</code>`, correct: false },
          { text: 'Remove the colon <code>:</code>', correct: false },
          { text: `Change <code>print(i)</code> to <code>print(1, ..., ${end})</code>`, correct: false }
        ]),
        hint: `range(1, ${end}) gives you 1 through ${end - 1} — it stops BEFORE ${end}...`,
        explanation: `<strong>range(1, ${end})</strong> produces 1 through ${end - 1} — it stops <em>before</em> the end number. To include ${end}, use <code>range(1, ${end + 1})</code>.`
      };
    },
    // Predict: subtraction
    () => {
      const a = randInt(20, 50), b = randInt(2, 15);
      return {
        type: 'predict', title: 'Take Away',
        description: 'What number gets printed?',
        concept: 'The - operator subtracts values',
        code: [`health = ${a}`, `damage = ${b}`, 'health = health - damage', 'print(health)'],
        options: shuffleOptions([
          { text: `<code>${a - b}</code>`, correct: true },
          { text: `<code>${a}</code>`, correct: false },
          { text: `<code>${b}</code>`, correct: false },
          { text: `<code>${a + b}</code>`, correct: false }
        ]),
        hint: 'Start with health, then subtract damage...',
        explanation: `health starts at ${a}, then we subtract ${b}: <strong>${a} - ${b} = ${a - b}</strong>.`
      };
    }
  ],

  intermediate: [
    // Predict: loop accumulator with random numbers
    () => {
      const nums = Array.from({ length: randInt(3, 5) }, () => randInt(1, 10));
      const total = nums.reduce((s, n) => s + n, 0);
      const numsStr = nums.join(', ');
      const wrongOpts = [nums[nums.length - 1], nums[0], total + randInt(1, 5)].map(n => n.toString());
      return {
        type: 'predict', title: 'Loop Counter',
        description: 'What number does this code print?',
        concept: 'Loops can build up a total',
        code: ['total = 0', `for num in [${numsStr}]:`, '    total = total + num', 'print(total)'],
        options: shuffleOptions([
          { text: `<code>${total}</code>`, correct: true },
          { text: `<code>${wrongOpts[0]}</code>`, correct: false },
          { text: `<code>${wrongOpts[1]}</code>`, correct: false },
          { text: '<code>0</code>', correct: false }
        ]),
        hint: `Walk through each step: 0+${nums[0]}=${nums[0]}, then...`,
        explanation: `The loop adds each number: ${nums.reduce((acc, n, i) => { const prev = i === 0 ? 0 : nums.slice(0, i).reduce((s, x) => s + x, 0); return acc + `<strong>${prev} + ${n} = ${prev + n}</strong>${i < nums.length - 1 ? ', then ' : ''}`; }, '')}. Final total: <strong>${total}</strong>.`
      };
    },
    // Fix: = vs == in if
    () => {
      const varName = randChoice(['password', 'answer', 'code', 'username', 'color']);
      const value = randChoice(['secret', 'yes', '1234', 'admin', 'blue']);
      const msg = randChoice(['Access granted!', 'Correct!', 'Welcome!', 'Success!']);
      return {
        type: 'fix', title: 'Equality Mix-up',
        description: `This should check if ${varName} is correct, but it has a subtle bug.`,
        concept: '= assigns, == compares',
        code: [`${varName} = "${value}"`, `if ${varName} = "${value}":`, `    print("${msg}")`],
        bugLine: 1,
        options: shuffleOptions([
          { text: 'Change <code>=</code> to <code>==</code> in the if statement', correct: true },
          { text: `Add quotes around ${value}`, correct: false },
          { text: 'Remove the colon at the end', correct: false },
          { text: `Capitalize <code>${varName}</code>`, correct: false }
        ]),
        hint: 'There are two different symbols: one for setting a value and one for checking...',
        explanation: `<strong>Single = assigns</strong> a value. <strong>Double == compares</strong>. In an if, use <code>==</code>.`
      };
    },
    // Spot: list index out of bounds
    () => {
      const items = shuffle(FOODS).slice(0, 3);
      return {
        type: 'spot', title: 'Index Oops',
        description: 'We want the last item from the list, but this crashes!',
        concept: 'List indices start at 0',
        code: [`foods = ["${items[0]}", "${items[1]}", "${items[2]}"]`, 'last = foods[3]', 'print(last)'],
        bugLine: 1,
        hint: 'If a list has 3 items and starts at index 0, what is the last valid index?',
        explanation: 'Lists start at <strong>index 0</strong>. With 3 items, valid indices are 0, 1, 2. <code>foods[3]</code> is out of bounds! Use <code>foods[2]</code> or <code>foods[-1]</code>.'
      };
    },
    // Predict: if/elif/else
    () => {
      const score = randInt(40, 95);
      let grade;
      if (score >= 90) grade = 'A';
      else if (score >= 70) grade = 'B';
      else grade = 'C';
      const grades = ['A', 'B', 'C'];
      return {
        type: 'predict', title: 'Grade Check',
        description: 'Trace through this code. What gets printed?',
        concept: 'Nested if/else follows one path',
        code: [
          `score = ${score}`,
          'if score >= 90:', '    grade = "A"',
          'elif score >= 70:', '    grade = "B"',
          'else:', '    grade = "C"',
          'print(grade)'
        ],
        options: shuffleOptions([
          { text: `<code>${grade}</code>`, correct: true },
          ...grades.filter(g => g !== grade).map(g => ({ text: `<code>${g}</code>`, correct: false })),
          { text: '<code>A</code> and <code>B</code>', correct: false }
        ]),
        hint: `Is ${score} >= 90? If not, is it >= 70?`,
        explanation: `Score is ${score}. ${score >= 90 ? 'That\'s >= 90, so grade = "A".' : score >= 70 ? `Not >= 90, but ${score} >= 70, so grade = "B".` : `Not >= 90, not >= 70, so we hit else: grade = "C".`} Only <strong>one branch</strong> runs.`
      };
    },
    // Spot: function prints instead of returning
    () => {
      const fn = randChoice(['area', 'total', 'average', 'sum', 'distance']);
      const a = randInt(2, 10), b = randInt(2, 10);
      return {
        type: 'spot', title: 'Function Fumble',
        description: `This function should return a result, but it doesn't work right.`,
        concept: 'Return sends a value back from a function',
        code: [
          `def ${fn}(a, b):`, `    result = a * b`, '    print(result)', '',
          `my_val = ${fn}(${a}, ${b})`, 'print("Result: " + str(my_val))'
        ],
        bugLine: 2,
        hint: 'The function shows the result on screen, but does it send it back?',
        explanation: 'The function uses <strong>print()</strong> instead of <strong>return</strong>. Print shows a value but doesn\'t send it back. Use <code>return result</code>.'
      };
    },
    // Fix: input returns string
    () => {
      const varName = randChoice(['age', 'score', 'level', 'count']);
      const addend = randInt(1, 10);
      return {
        type: 'fix', title: 'String vs Number',
        description: `We're asking for a number, but the math doesn't work.`,
        concept: 'Input returns a string, not a number',
        code: [`${varName} = input("Enter ${varName}: ")`, `result = ${varName} + ${addend}`, 'print(result)'],
        bugLine: 1,
        options: shuffleOptions([
          { text: `Wrap in <code>int()</code>: <code>result = int(${varName}) + ${addend}</code>`, correct: true },
          { text: `Change <code>+ ${addend}</code> to <code>+ "${addend}"</code>`, correct: false },
          { text: 'Change <code>input</code> to <code>number_input</code>', correct: false },
          { text: 'Remove <code>print(result)</code>', correct: false }
        ]),
        hint: 'input() always returns text, even if you type a number...',
        explanation: '<strong>input()</strong> always returns a <strong>string</strong>. Use <code>int()</code> to convert it to a number before doing math.'
      };
    },
    // Spot: infinite loop
    () => {
      const limit = randInt(3, 8);
      return {
        type: 'spot', title: 'Infinite Loop',
        description: `This should count from 1 to ${limit}, but runs forever! Find why.`,
        concept: 'While loops need their condition to eventually become false',
        code: ['count = 1', `while count <= ${limit}:`, '    print(count)', '    count = count'],
        bugLine: 3,
        hint: 'What should happen to count each time through the loop?',
        explanation: '<strong>count = count</strong> doesn\'t change anything — count stays 1 forever! It should be <code>count = count + 1</code>.'
      };
    },
    // Predict: list slicing
    () => {
      const letters = shuffle(['a', 'b', 'c', 'd', 'e', 'f', 'g']).slice(0, 5);
      const start = randInt(0, 2), end = randInt(start + 2, 4);
      const sliced = letters.slice(start, end);
      const listStr = letters.map(l => `"${l}"`).join(', ');
      const sliceStr = sliced.map(l => `"${l}"`).join(', ');
      return {
        type: 'predict', title: 'List Slicing',
        description: 'What does this code print?',
        concept: 'Slicing extracts part of a list',
        code: [`letters = [${listStr}]`, `piece = letters[${start}:${end}]`, 'print(piece)'],
        options: shuffleOptions([
          { text: `<code>[${sliceStr}]</code>`, correct: true },
          { text: `<code>[${letters.slice(start + 1, end + 1).map(l => `"${l}"`).join(', ')}]</code>`, correct: false },
          { text: `<code>[${letters.slice(0, end).map(l => `"${l}"`).join(', ')}]</code>`, correct: false },
          { text: `<code>[${letters.slice(start, end + 1).map(l => `"${l}"`).join(', ')}]</code>`, correct: false }
        ]),
        hint: `Slicing starts at index ${start} and stops BEFORE index ${end}...`,
        explanation: `<strong>letters[${start}:${end}]</strong> takes items at index ${start} through ${end - 1} (stops before ${end}). Result: <strong>[${sliceStr}]</strong>.`
      };
    },
    // Spot: dictionary key error
    () => {
      const obj = randChoice(['student', 'player', 'pet', 'car']);
      const key1 = randChoice(['name', 'type', 'color']);
      const val1 = randChoice(NAMES);
      const key2 = randChoice(['grade', 'score', 'level']);
      const val2 = randChoice(['A', 'B', '10']);
      const badKey = randChoice(['age', 'height', 'speed', 'size']);
      return {
        type: 'spot', title: 'Key Error',
        description: 'We\'re reading from a dictionary, but one line will crash.',
        concept: 'Dictionary keys must exist or use .get()',
        code: [
          `${obj} = {"${key1}": "${val1}", "${key2}": "${val2}"}`,
          `print(${obj}["${key1}"])`,
          `print(${obj}["${badKey}"])`
        ],
        bugLine: 2,
        hint: 'Check what keys actually exist in the dictionary...',
        explanation: `The dictionary only has <strong>"${key1}"</strong> and <strong>"${key2}"</strong>. Trying <strong>"${badKey}"</strong> causes a KeyError! Use <code>.get("${badKey}", "default")</code>.`
      };
    },
    // Spot: scope issue
    () => {
      const fn = randChoice(['set_greeting', 'set_message', 'set_name', 'create_text']);
      const varName = randChoice(['message', 'text', 'greeting', 'output']);
      const value = randChoice(GREETINGS) + '!';
      return {
        type: 'spot', title: 'Scope Trouble',
        description: 'This code should use a value from a function, but something goes wrong.',
        concept: 'Variables inside functions are local',
        code: [`def ${fn}():`, `    ${varName} = "${value}"`, '', `${fn}()`, `print(${varName})`],
        bugLine: 4,
        hint: `Where was "${varName}" created? Can code outside the function see it?`,
        explanation: `<strong>${varName}</strong> was created <em>inside</em> the function — it only exists there. The function should <code>return ${varName}</code>.`
      };
    }
  ],

  advanced: [
    // Predict: list comprehension with random nums
    () => {
      const nums = Array.from({ length: 6 }, () => randInt(1, 10));
      const divisor = randChoice([2, 3]);
      const filtered = nums.filter(n => n % divisor === 0);
      const squared = filtered.map(n => n * n);
      const numsStr = nums.join(', ');
      const word = divisor === 2 ? 'even' : 'divisible by 3';
      return {
        type: 'predict', title: 'Comprehension',
        description: 'What does this one-liner produce?',
        concept: 'List comprehensions filter and transform',
        code: [
          `nums = [${numsStr}]`,
          `result = [n * n for n in nums if n % ${divisor} == 0]`,
          'print(result)'
        ],
        options: shuffleOptions([
          { text: `<code>[${squared.join(', ')}]</code>`, correct: true },
          { text: `<code>[${filtered.join(', ')}]</code>`, correct: false },
          { text: `<code>[${nums.map(n => n * n).join(', ')}]</code>`, correct: false },
          { text: `<code>[${nums.filter(n => n % divisor !== 0).map(n => n * n).join(', ')}]</code>`, correct: false }
        ]),
        hint: `First filter: which numbers are ${word}? Then square each...`,
        explanation: `Filter for ${word} numbers (${filtered.join(', ')}), then square: ${filtered.map(n => `${n}*${n}=${n*n}`).join(', ')}. Result: <strong>[${squared.join(', ')}]</strong>.`
      };
    },
    // Predict: string immutability
    () => {
      const str = randChoice(['Hello World', 'Good Morning', 'Happy Day', 'Cool Beans']);
      const target = str.split(' ')[1];
      const replacement = randChoice(['Python', 'Code', 'Friend', 'Bug']);
      return {
        type: 'predict', title: 'String Trick',
        description: 'What is the final value of result?',
        concept: 'Strings are immutable — methods return new strings',
        code: [
          `text = "${str}"`, 'text.lower()',
          `text.replace("${target}", "${replacement}")`,
          'result = text', 'print(result)'
        ],
        options: shuffleOptions([
          { text: `<code>${str}</code>`, correct: true },
          { text: `<code>${str.replace(target, replacement)}</code>`, correct: false },
          { text: `<code>${str.toLowerCase()}</code>`, correct: false },
          { text: `<code>${str.toLowerCase().replace(target.toLowerCase(), replacement)}</code>`, correct: false }
        ]),
        hint: 'String methods return NEW strings — they don\'t change the original...',
        explanation: `Strings are <strong>immutable</strong>. <code>.lower()</code> and <code>.replace()</code> return new strings, but we never saved them! <code>text</code> stays <strong>"${str}"</strong>.`
      };
    },
    // Predict: dict merge
    () => {
      const k1 = randChoice(['color', 'theme', 'mode']);
      const k2 = randChoice(['size', 'font', 'width']);
      const k3 = randChoice(['count', 'level', 'score']);
      const v1a = randChoice(COLORS), v1b = randChoice(COLORS.filter(c => c !== v1a));
      const v2 = randChoice(['M', 'L', 'XL', 'bold', '14px', '100']);
      const v3a = randInt(1, 5), v3b = randInt(6, 20);
      return {
        type: 'predict', title: 'Dict Merge',
        description: 'What does the merged dictionary look like?',
        concept: 'Later keys overwrite earlier ones in merge',
        code: [
          `defaults = {"${k1}": "${v1a}", "${k2}": "${v2}", "${k3}": ${v3a}}`,
          `custom = {"${k1}": "${v1b}", "${k3}": ${v3b}}`,
          'merged = {**defaults, **custom}', 'print(merged)'
        ],
        options: shuffleOptions([
          { text: `<code>{"${k1}": "${v1b}", "${k2}": "${v2}", "${k3}": ${v3b}}</code>`, correct: true },
          { text: `<code>{"${k1}": "${v1a}", "${k2}": "${v2}", "${k3}": ${v3a}}</code>`, correct: false },
          { text: `<code>{"${k1}": "${v1b}", "${k3}": ${v3b}}</code>`, correct: false },
          { text: '<code>Error</code>', correct: false }
        ]),
        hint: 'When two dicts share a key, the second one wins...',
        explanation: `Defaults go first, then custom <strong>overwrites</strong> matching keys. "${k2}" only exists in defaults so it stays. "${k1}" and "${k3}" get custom's values.`
      };
    },
    // Spot: mutable default
    () => {
      const item1 = randChoice(FOODS), item2 = randChoice(FOODS.filter(f => f !== item1));
      return {
        type: 'spot', title: 'Default Trap',
        description: 'This function has a sneaky bug that causes items to pile up between calls!',
        concept: 'Mutable default arguments are shared',
        code: [
          'def add_item(item, basket=[]):', '    basket.append(item)', '    return basket', '',
          `print(add_item("${item1}"))`, `print(add_item("${item2}"))`
        ],
        bugLine: 0,
        hint: 'The default list is created once when the function is defined...',
        explanation: 'The default <strong>basket=[]</strong> is created once and <strong>shared across all calls</strong>. Fix: use <code>basket=None</code> and create a new list inside.'
      };
    },
    // Fix: missing base case in recursion
    () => {
      const fn = randChoice(['factorial', 'countdown', 'power', 'sum_to']);
      return {
        type: 'fix', title: 'Recursion Crash',
        description: `This ${fn} function crashes with a stack overflow.`,
        concept: 'Recursive functions need a base case',
        code: [`def ${fn}(n):`, `    return n * ${fn}(n - 1)`],
        bugLine: 1,
        options: shuffleOptions([
          { text: 'Add a base case: <code>if n <= 1: return 1</code>', correct: true },
          { text: 'Change <code>n - 1</code> to <code>n - 2</code>', correct: false },
          { text: 'Replace <code>*</code> with <code>+</code>', correct: false },
          { text: 'Add <code>return n</code> at the end', correct: false }
        ]),
        hint: 'When does the function stop calling itself?',
        explanation: 'Without a <strong>base case</strong>, it calls itself forever. Every recursive function needs a stopping condition: <code>if n <= 1: return 1</code>.'
      };
    },
    // Spot: boolean logic and/or mix-up
    () => {
      const val = randInt(10, 16);
      const flag = randChoice(['has_ticket', 'is_vip', 'has_pass', 'is_member']);
      return {
        type: 'spot', title: 'Logic Flaw',
        description: 'This access check lets in people it shouldn\'t. Find the flaw.',
        concept: 'and/or logic must match intent',
        code: [
          `age = ${val}`, `${flag} = False`,
          `if age >= 18 or ${flag}:`, '    print("Welcome in!")',
          'else:', '    print("Sorry, no entry.")'
        ],
        bugLine: 2,
        hint: 'Should BOTH conditions be needed, or just one?',
        explanation: 'Using <strong>or</strong> means either condition alone is enough. If you need BOTH, use <strong>and</strong>. Think carefully about what your logic means!'
      };
    },
    // Fix: super().__init__ missing
    () => {
      const parent = randChoice(['Animal', 'Vehicle', 'Shape', 'Character']);
      const child = randChoice({ Animal: ['Dog', 'Cat'], Vehicle: ['Car', 'Bike'], Shape: ['Circle', 'Square'], Character: ['Hero', 'Wizard'] }[parent]);
      const prop1 = randChoice(['name', 'title', 'label']);
      const prop2 = randChoice(['breed', 'model', 'size', 'power']);
      return {
        type: 'fix', title: 'Inheritance Bug',
        description: `The ${child} class inherits from ${parent}, but a property is missing.`,
        concept: 'super().__init__() initializes the parent',
        code: [
          `class ${parent}:`, `    def __init__(self, ${prop1}):`, `        self.${prop1} = ${prop1}`, '',
          `class ${child}(${parent}):`, `    def __init__(self, ${prop1}, ${prop2}):`, `        self.${prop2} = ${prop2}`, '',
          `obj = ${child}("Rex", "big")`, `print(obj.${prop1})`
        ],
        bugLine: 6,
        options: shuffleOptions([
          { text: `Add <code>super().__init__(${prop1})</code> before <code>self.${prop2}</code>`, correct: true },
          { text: `Change <code>${child}(${parent})</code> to <code>${child}()</code>`, correct: false },
          { text: `Add <code>self.${prop1} = ${prop1}</code> in ${child}`, correct: false },
          { text: `Remove __init__ from ${child}`, correct: false }
        ]),
        hint: `${child} overrides __init__ but never calls the parent's version...`,
        explanation: `When ${child} defines its own <code>__init__</code>, the parent's setup never runs! Add <code>super().__init__(${prop1})</code>.`
      };
    },
    // Spot: shallow copy
    () => {
      const a = randInt(1, 5), b = randInt(6, 10), c = randInt(11, 15), d = randInt(16, 20);
      const extra = randInt(50, 99);
      return {
        type: 'spot', title: 'Copy Surprise',
        description: 'Changing the copy also changes the original! Find why.',
        concept: 'Nested lists are not deep copied',
        code: [
          `original = [[${a}, ${b}], [${c}, ${d}]]`, 'copy = original.copy()',
          `copy[0].append(${extra})`, 'print(original)'
        ],
        bugLine: 1,
        hint: '.copy() only copies the outer list, not the inner lists...',
        explanation: '<strong>.copy()</strong> creates a <strong>shallow copy</strong> — inner lists are still shared. Use <code>import copy; copy.deepcopy()</code> for a true independent copy.'
      };
    }
  ]
};

const CHALLENGES_PER_RUN = 10;

function generateChallengeSet(difficulty) {
  // Get static challenges
  const staticPool = CHALLENGES[difficulty].map(ch => ({ ...ch }));
  // Generate template-based challenges
  const templates = TEMPLATES[difficulty] || [];
  const generated = templates.map(fn => {
    const ch = fn();
    ch.id = ch.id || 'gen_' + Math.random().toString(36).slice(2, 8);
    return ch;
  });
  // Combine and shuffle
  const combined = shuffle([...staticPool, ...generated]);
  // Pick the number we need
  return combined.slice(0, CHALLENGES_PER_RUN);
}

// ===== GAME ENGINE =====
class Game {
  constructor() {
    this.state = {
      currentScreen: 'home-screen',
      selectedDifficulty: null,
      generatedChallenges: [],
      currentLevelIndex: 0,
      challenges: [],
      lives: 5,
      maxLives: 5,
      score: 0,
      streak: 0,
      bestStreak: 0,
      hintsRemaining: 4,
      totalCorrect: 0,
      totalAnswered: 0,
      conceptsLearned: [],
      selectedAnswer: null,
      answered: false,
      hintShown: false
    };

    this.progress = this.loadProgress();
    this.updateHomeStats();
  }

  // === PROGRESS / STORAGE ===
  loadProgress() {
    try {
      const saved = localStorage.getItem('findTheProblem_progress');
      return saved ? JSON.parse(saved) : { beginner: {}, intermediate: {}, advanced: {} };
    } catch {
      return { beginner: {}, intermediate: {}, advanced: {} };
    }
  }

  saveProgress() {
    try {
      localStorage.setItem('findTheProblem_progress', JSON.stringify(this.progress));
    } catch { /* storage full or disabled */ }
  }

  getLevelStars(difficulty, levelIndex) {
    return this.progress[difficulty]?.[levelIndex]?.stars || 0;
  }

  setLevelStars(difficulty, levelIndex, stars) {
    if (!this.progress[difficulty]) this.progress[difficulty] = {};
    const prev = this.progress[difficulty][levelIndex]?.stars || 0;
    if (stars > prev) {
      this.progress[difficulty][levelIndex] = { stars, completed: true };
      this.saveProgress();
    }
  }

  getCategoryProgress(difficulty) {
    const total = CHALLENGES[difficulty]?.length || 0;
    if (!total) return { completed: 0, total, stars: 0, maxStars: total * 3 };
    let completed = 0, stars = 0;
    for (let i = 0; i < total; i++) {
      const s = this.getLevelStars(difficulty, i);
      if (s > 0) completed++;
      stars += s;
    }
    return { completed, total, stars, maxStars: total * 3 };
  }

  // === NAVIGATION ===
  showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    const screen = document.getElementById(screenId);
    if (screen) {
      screen.classList.add('active');
      this.state.currentScreen = screenId;
    }

    if (screenId === 'category-screen') this.renderCategories();
    if (screenId === 'home-screen') this.updateHomeStats();
  }

  // === HOME ===
  startGame() {
    this.showScreen('category-screen');
  }

  updateHomeStats() {
    const el = document.getElementById('home-stats');
    let totalStars = 0, totalCompleted = 0, totalLevels = 0;
    for (const d of ['beginner', 'intermediate', 'advanced']) {
      const p = this.getCategoryProgress(d);
      totalStars += p.stars;
      totalCompleted += p.completed;
      totalLevels += p.total;
    }
    if (totalCompleted > 0) {
      el.innerHTML = `<span style="color:var(--accent)">&#9733;</span> ${totalStars} stars earned &middot; ${totalCompleted}/${totalLevels} completed`;
    } else {
      el.textContent = '';
    }
  }

  // === CATEGORIES ===
  renderCategories() {
    for (const d of ['beginner', 'intermediate', 'advanced']) {
      const p = this.getCategoryProgress(d);
      const starsEl = document.getElementById(`${d}-stars`);
      const progEl = document.getElementById(`${d}-progress`);

      let starsHtml = '';
      for (let i = 0; i < p.maxStars; i++) {
        starsHtml += `<span style="color:${i < p.stars ? 'var(--accent)' : 'var(--text-muted)'}">&#9733;</span>`;
      }
      // Show compact star count instead of individual stars for large counts
      starsEl.innerHTML = `<span style="color:var(--accent)">&#9733;</span> ${p.stars}/${p.maxStars}`;

      const pct = p.total > 0 ? (p.completed / p.total * 100) : 0;
      progEl.innerHTML = `<div class="progress-fill" style="width:${pct}%"></div>`;
    }
  }

  selectCategory(difficulty) {
    this.state.selectedDifficulty = difficulty;
    this.state.generatedChallenges = generateChallengeSet(difficulty);
    this.showScreen('level-screen');
    this.renderLevels();
  }

  // === LEVELS ===
  renderLevels() {
    const d = this.state.selectedDifficulty;
    const challenges = this.state.generatedChallenges;
    const grid = document.getElementById('level-grid');
    const titleEl = document.getElementById('level-screen-title');

    const titles = { beginner: 'Beginner Bugs', intermediate: 'Tricky Troubles', advanced: 'Expert Errors' };
    titleEl.textContent = titles[d] || 'Select Level';

    grid.innerHTML = '';
    challenges.forEach((ch, i) => {
      const stars = this.getLevelStars(d, i);
      const isCompleted = stars > 0;
      const prevCompleted = i === 0 || this.getLevelStars(d, i - 1) > 0;
      const isLocked = !prevCompleted && !isCompleted;
      const isCurrent = prevCompleted && !isCompleted;

      const btn = document.createElement('button');
      btn.className = `level-btn ${isCompleted ? 'completed' : ''} ${isLocked ? 'locked' : ''} ${isCurrent ? 'current' : ''}`;
      btn.innerHTML = `
        <span>${i + 1}</span>
        <div class="level-stars">
          ${[1,2,3].map(s => `<span class="star ${s <= stars ? 'earned' : ''}">&#9733;</span>`).join('')}
        </div>
      `;

      if (!isLocked) {
        btn.onclick = () => this.startLevel(i);
      }

      grid.appendChild(btn);
    });
  }

  // === START LEVEL ===
  startLevel(index) {
    const d = this.state.selectedDifficulty;
    this.state.currentLevelIndex = index;
    this.state.challenges = [this.state.generatedChallenges[index]];
    this.state.lives = this.state.maxLives;
    this.state.score = 0;
    this.state.streak = 0;
    this.state.bestStreak = 0;
    this.state.hintsRemaining = 4;
    this.state.totalCorrect = 0;
    this.state.totalAnswered = 0;
    this.state.conceptsLearned = [];
    this.state.selectedAnswer = null;
    this.state.answered = false;
    this.state.hintShown = false;

    this.showScreen('game-screen');
    this.renderChallenge();
  }

  // === RENDER CHALLENGE ===
  renderChallenge() {
    const ch = this.state.challenges[0];
    if (!ch) return;

    // Header info
    this.renderHearts();
    document.getElementById('score-value').textContent = this.state.score;
    document.getElementById('level-indicator').textContent =
      `${this.state.currentLevelIndex + 1}/${this.state.generatedChallenges.length}`;
    this.updateStreakDisplay();

    // Challenge type badge
    const badge = document.getElementById('challenge-type-badge');
    const typeLabels = { spot: 'Spot the Bug', fix: 'Fix the Code', predict: 'Predict Output' };
    badge.textContent = typeLabels[ch.type] || ch.type;
    badge.className = `challenge-type-badge ${ch.type}`;

    // Title and description
    document.getElementById('challenge-title').textContent = ch.title;
    document.getElementById('challenge-description').textContent = ch.description;

    // Code editor
    const editorBody = document.getElementById('editor-body');
    editorBody.innerHTML = '';

    ch.code.forEach((line, i) => {
      const lineEl = document.createElement('div');
      lineEl.className = 'code-line';
      if (ch.type === 'spot') lineEl.classList.add('clickable');
      lineEl.dataset.lineIndex = i;

      lineEl.innerHTML = `
        <span class="line-number">${i + 1}</span>
        <span class="line-content">${this.highlightSyntax(line)}</span>
      `;

      if (ch.type === 'spot') {
        lineEl.setAttribute('role', 'button');
        lineEl.setAttribute('tabindex', '0');
        lineEl.setAttribute('aria-label', `Line ${i + 1}: ${line || 'empty line'}`);
        if (!this.state.answered) {
          lineEl.onclick = () => this.selectCodeLine(i);
          lineEl.onkeydown = (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              this.selectCodeLine(i);
            }
          };
        }
      }

      editorBody.appendChild(lineEl);
    });

    // Options (for fix and predict types)
    const optionsContainer = document.getElementById('options-container');
    optionsContainer.innerHTML = '';

    if (ch.type !== 'spot' && ch.options) {
      const labels = ['A', 'B', 'C', 'D'];
      ch.options.forEach((opt, i) => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.dataset.index = i;
        btn.innerHTML = `
          <span class="option-label">${labels[i]}</span>
          <span class="option-text">${opt.text}</span>
        `;
        btn.onclick = () => this.selectOption(i);
        optionsContainer.appendChild(btn);
      });
    }

    // Buttons
    const submitBtn = document.getElementById('submit-btn');
    submitBtn.style.display = (ch.type === 'spot') ? 'none' : 'none'; // Show when option selected
    submitBtn.disabled = true;

    const hintBtn = document.getElementById('hint-btn');
    hintBtn.disabled = this.state.hintsRemaining <= 0;
    document.getElementById('hint-count').textContent = `(${this.state.hintsRemaining})`;

    // Clear hint display
    const existing = document.querySelector('.hint-display');
    if (existing) existing.remove();

    // Reset state
    this.state.selectedAnswer = null;
    this.state.answered = false;
    this.state.hintShown = false;

    // Hide feedback overlay
    document.getElementById('feedback-overlay').classList.remove('show');
  }

  // === SYNTAX HIGHLIGHTING ===
  highlightSyntax(line) {
    if (!line.trim()) return '&nbsp;';

    let html = this.escapeHtml(line);

    // Comments
    html = html.replace(/(#.*)$/gm, '<span class="syn-comment">$1</span>');

    // Keywords
    const keywords = ['def', 'class', 'if', 'elif', 'else', 'for', 'while', 'in', 'return', 'import', 'from', 'and', 'or', 'not', 'True', 'False', 'None', 'try', 'except', 'with', 'as', 'is'];
    keywords.forEach(kw => {
      const re = new RegExp(`\\b(${kw})\\b`, 'g');
      html = html.replace(re, '<span class="syn-keyword">$1</span>');
    });

    // Strings (double and single quotes)
    html = html.replace(/(&quot;[^&]*?&quot;|&#39;[^&]*?&#39;|"[^"]*?"|'[^']*?')/g, '<span class="syn-string">$1</span>');

    // Numbers
    html = html.replace(/\b(\d+)\b/g, '<span class="syn-number">$1</span>');

    // Built-in functions
    const builtins = ['print', 'range', 'len', 'str', 'int', 'float', 'input', 'type', 'list', 'dict', 'set', 'tuple', 'super'];
    builtins.forEach(fn => {
      const re = new RegExp(`\\b(${fn})(\\()`, 'g');
      html = html.replace(re, '<span class="syn-builtin">$1</span>$2');
    });

    // Function definitions
    html = html.replace(/\b(def)\b\s+(\w+)/g, '$1 <span class="syn-function">$2</span>');

    return html;
  }

  escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }

  // === INTERACTIONS ===
  selectCodeLine(index) {
    if (this.state.answered) return;

    // Clear previous selection
    document.querySelectorAll('.code-line').forEach(el => el.classList.remove('selected'));

    // Select this line
    const line = document.querySelector(`.code-line[data-line-index="${index}"]`);
    if (line) line.classList.add('selected');

    this.state.selectedAnswer = index;

    // Auto-submit for spot type
    setTimeout(() => this.submitAnswer(), 300);
  }

  selectOption(index) {
    if (this.state.answered) return;

    // Clear previous selection
    document.querySelectorAll('.option-btn').forEach(el => el.classList.remove('selected'));

    // Select this option
    const btn = document.querySelector(`.option-btn[data-index="${index}"]`);
    if (btn) btn.classList.add('selected');

    this.state.selectedAnswer = index;

    // Show submit button
    const submitBtn = document.getElementById('submit-btn');
    submitBtn.style.display = 'inline-flex';
    submitBtn.disabled = false;
  }

  // === SUBMIT ANSWER ===
  submitAnswer() {
    if (this.state.answered || this.state.selectedAnswer === null) return;
    this.state.answered = true;
    this.state.totalAnswered++;

    const ch = this.state.challenges[0];
    let isCorrect = false;

    if (ch.type === 'spot') {
      isCorrect = this.state.selectedAnswer === ch.bugLine;
      this.revealSpotAnswer(isCorrect, ch.bugLine);
    } else {
      const correctIndex = ch.options.findIndex(o => o.correct);
      isCorrect = this.state.selectedAnswer === correctIndex;
      this.revealOptionAnswer(isCorrect, correctIndex);
    }

    if (isCorrect) {
      this.handleCorrect(ch);
    } else {
      this.handleWrong(ch);
    }
  }

  revealSpotAnswer(isCorrect, bugLine) {
    document.querySelectorAll('.code-line').forEach(el => {
      el.classList.remove('clickable');
      el.onclick = null;
      const idx = parseInt(el.dataset.lineIndex);
      if (idx === bugLine) {
        el.classList.add(isCorrect ? 'correct' : 'bug-reveal');
      }
      if (!isCorrect && el.classList.contains('selected')) {
        el.classList.add('wrong');
      }
    });
  }

  revealOptionAnswer(isCorrect, correctIndex) {
    document.querySelectorAll('.option-btn').forEach(el => {
      el.classList.add('disabled');
      const idx = parseInt(el.dataset.index);
      if (idx === correctIndex) el.classList.add('correct');
      if (!isCorrect && el.classList.contains('selected')) el.classList.add('wrong');
    });
    document.getElementById('submit-btn').style.display = 'none';
  }

  handleCorrect(challenge) {
    this.state.totalCorrect++;
    this.state.streak++;
    if (this.state.streak > this.state.bestStreak) {
      this.state.bestStreak = this.state.streak;
    }

    // Score: base + streak bonus - hint penalty
    let points = 100;
    if (this.state.streak >= 3) points += 50;
    if (this.state.streak >= 5) points += 50;
    if (this.state.hintShown) points -= 30;
    this.state.score += points;

    if (!this.state.conceptsLearned.includes(challenge.concept)) {
      this.state.conceptsLearned.push(challenge.concept);
    }

    this.updateStreakDisplay();
    document.getElementById('score-value').textContent = this.state.score;
    this.showScorePopup(`+${points}`);

    // Show feedback
    setTimeout(() => {
      this.showFeedback(true, challenge, points);
    }, 600);
  }

  handleWrong(challenge) {
    this.state.streak = 0;
    this.state.lives--;
    if (this.state.hintsRemaining > 0) {
      this.state.hintsRemaining--;
      document.getElementById('hint-count').textContent = `(${this.state.hintsRemaining})`;
      if (this.state.hintsRemaining <= 0) {
        document.getElementById('hint-btn').disabled = true;
      }
    }
    this.updateStreakDisplay();
    this.renderHearts();

    if (!this.state.conceptsLearned.includes(challenge.concept)) {
      this.state.conceptsLearned.push(challenge.concept);
    }

    // Shake effect
    document.getElementById('game-screen').classList.add('shake');
    setTimeout(() => document.getElementById('game-screen').classList.remove('shake'), 400);

    setTimeout(() => {
      this.showFeedback(false, challenge, 0);
    }, 600);
  }

  // === HINT ===
  useHint() {
    if (this.state.hintsRemaining <= 0 || this.state.answered) return;
    this.state.hintsRemaining--;
    this.state.hintShown = true;

    document.getElementById('hint-count').textContent = `(${this.state.hintsRemaining})`;
    if (this.state.hintsRemaining <= 0) {
      document.getElementById('hint-btn').disabled = true;
    }

    const ch = this.state.challenges[0];
    const existing = document.querySelector('.hint-display');
    if (existing) existing.remove();

    const hint = document.createElement('div');
    hint.className = 'hint-display';
    hint.textContent = ch.hint;
    document.getElementById('options-container').before(hint);
  }

  // === HEARTS ===
  renderHearts() {
    const container = document.getElementById('hearts');
    container.innerHTML = '';
    for (let i = 0; i < this.state.maxLives; i++) {
      const heart = document.createElement('span');
      heart.className = `heart ${i >= this.state.lives ? 'lost' : ''}`;
      heart.innerHTML = '&#10084;';
      if (i === this.state.lives && this.state.answered && this.state.lives < this.state.maxLives) {
        heart.classList.add('breaking');
      }
      container.appendChild(heart);
    }
  }

  // === STREAK ===
  updateStreakDisplay() {
    const display = document.getElementById('streak-display');
    const count = document.getElementById('streak-count');
    if (this.state.streak >= 2) {
      display.classList.add('visible');
      count.textContent = this.state.streak;
    } else {
      display.classList.remove('visible');
    }
  }

  // === SCORE POPUP ===
  showScorePopup(text) {
    const popup = document.createElement('div');
    popup.className = 'score-popup';
    popup.textContent = text;
    popup.style.left = '50%';
    popup.style.top = '40%';
    popup.style.transform = 'translateX(-50%)';
    document.body.appendChild(popup);
    setTimeout(() => popup.remove(), 1000);
  }

  // === FEEDBACK ===
  showFeedback(isCorrect, challenge, points) {
    const overlay = document.getElementById('feedback-overlay');
    const icon = document.getElementById('feedback-icon');
    const title = document.getElementById('feedback-title');
    const message = document.getElementById('feedback-message');
    const explanation = document.getElementById('feedback-explanation');
    const nextBtn = document.getElementById('feedback-next-btn');

    if (isCorrect) {
      const phrases = ['Awesome!', 'Nailed it!', 'Great catch!', 'You found it!', 'Bug squashed!', 'Perfect!'];
      icon.textContent = '\u{1F389}';
      title.textContent = phrases[Math.floor(Math.random() * phrases.length)];
      title.className = 'feedback-title correct';
      message.textContent = `+${points} points${this.state.streak >= 3 ? ` (streak bonus!)` : ''}`;
    } else {
      const phrases = ['Not quite!', 'Good try!', 'Almost!', 'Keep going!'];
      icon.textContent = '\u{1F914}';
      title.textContent = phrases[Math.floor(Math.random() * phrases.length)];
      title.className = 'feedback-title wrong';
      message.textContent = this.state.lives > 0
        ? `${this.state.lives} ${this.state.lives === 1 ? 'heart' : 'hearts'} remaining`
        : 'No hearts left!';
    }

    explanation.innerHTML = `<strong>Concept:</strong> ${challenge.concept}<br><br>${challenge.explanation}`;

    // Retry button (only on wrong answers with lives remaining)
    const retryBtn = document.getElementById('feedback-retry-btn');
    if (!isCorrect && this.state.lives > 0) {
      retryBtn.style.display = 'inline-flex';
    } else {
      retryBtn.style.display = 'none';
    }

    // Next button text
    const d = this.state.selectedDifficulty;
    const nextIndex = this.state.currentLevelIndex + 1;
    const hasNextLevel = nextIndex < this.state.generatedChallenges.length;

    if (!isCorrect && this.state.lives > 0) {
      nextBtn.innerHTML = 'Skip &#8594;';
    } else if (this.state.lives <= 0) {
      nextBtn.textContent = 'See Results';
    } else if (hasNextLevel) {
      nextBtn.innerHTML = 'Next Challenge &#8594;';
    } else {
      nextBtn.textContent = 'See Results';
    }

    overlay.classList.add('show');

    // Focus management: move focus into the overlay
    const firstBtn = overlay.querySelector('.btn-retry[style*="inline-flex"], .btn-next');
    if (firstBtn) firstBtn.focus();

    // Focus trap and Escape handler
    this._overlayKeyHandler = (e) => {
      if (e.key === 'Escape') {
        // Escape acts like "Next" to dismiss
        this.nextChallenge();
        return;
      }
      if (e.key === 'Tab') {
        const focusable = overlay.querySelectorAll('button:not([style*="display:none"]):not([style*="display: none"])');
        const btns = Array.from(focusable).filter(b => b.offsetParent !== null);
        if (btns.length === 0) return;
        const first = btns[0];
        const last = btns[btns.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener('keydown', this._overlayKeyHandler);
  }

  _removeOverlayTrap() {
    if (this._overlayKeyHandler) {
      document.removeEventListener('keydown', this._overlayKeyHandler);
      this._overlayKeyHandler = null;
    }
  }

  // === RETRY CHALLENGE ===
  retryChallenge() {
    this._removeOverlayTrap();
    document.getElementById('feedback-overlay').classList.remove('show');
    this.state.selectedAnswer = null;
    this.state.answered = false;
    this.state.hintShown = false;
    this.renderChallenge();
  }

  // === NEXT CHALLENGE ===
  nextChallenge() {
    this._removeOverlayTrap();
    document.getElementById('feedback-overlay').classList.remove('show');

    const d = this.state.selectedDifficulty;
    const nextIndex = this.state.currentLevelIndex + 1;

    // Save stars for current level if correct
    if (this.state.totalCorrect > 0) {
      let stars = 1;
      if (this.state.lives >= 2 && !this.state.hintShown) stars = 3;
      else if (this.state.lives >= 1) stars = 2;
      this.setLevelStars(d, this.state.currentLevelIndex, stars);
    }

    // Game over or all done
    if (this.state.lives <= 0 || nextIndex >= this.state.generatedChallenges.length) {
      this.showResults();
      return;
    }

    // Load next level
    this.state.currentLevelIndex = nextIndex;
    this.state.challenges = [this.state.generatedChallenges[nextIndex]];
    this.state.selectedAnswer = null;
    this.state.answered = false;
    this.state.hintShown = false;
    this.renderChallenge();
  }

  // === RESULTS ===
  showResults() {
    this.showScreen('results-screen');

    const totalInCategory = this.state.generatedChallenges.length;
    const ratio = this.state.totalCorrect / Math.max(this.state.totalAnswered, 1);

    // Title
    const title = document.getElementById('results-title');
    if (ratio >= 0.8) title.textContent = 'Amazing Detective!';
    else if (ratio >= 0.5) title.textContent = 'Great Job!';
    else title.textContent = 'Keep Practicing!';

    // Stars
    let earnedStars = 0;
    if (ratio >= 0.9 && this.state.lives >= 2) earnedStars = 3;
    else if (ratio >= 0.6) earnedStars = 2;
    else if (this.state.totalCorrect > 0) earnedStars = 1;

    const starsContainer = document.getElementById('results-stars');
    starsContainer.innerHTML = '';
    for (let i = 0; i < 3; i++) {
      const star = document.createElement('span');
      star.className = `result-star ${i < earnedStars ? 'earned' : 'empty'}`;
      star.textContent = '\u2605';
      star.style.animationDelay = `${i * 0.2}s`;
      starsContainer.appendChild(star);
    }

    // Stats
    document.getElementById('result-score').textContent = this.state.score;
    document.getElementById('result-correct').textContent = `${this.state.totalCorrect}/${this.state.totalAnswered}`;
    document.getElementById('result-streak').textContent = this.state.bestStreak;

    // Concepts learned
    const list = document.getElementById('concepts-list');
    list.innerHTML = '';
    this.state.conceptsLearned.forEach(c => {
      const li = document.createElement('li');
      li.textContent = c;
      list.appendChild(li);
    });

    // Confetti for good results
    if (earnedStars >= 2) {
      this.launchConfetti();
    }
  }

  // === RETRY ===
  retryCategory() {
    const d = this.state.selectedDifficulty;
    if (d) {
      this.state.generatedChallenges = generateChallengeSet(d);
      this.startLevel(0);
    }
  }

  // === CONFIRM QUIT ===
  confirmQuit() {
    if (this.state.answered && this.state.totalAnswered > 0) {
      // Save progress before quitting
      if (this.state.totalCorrect > 0) {
        let stars = 1;
        if (this.state.lives >= 2 && !this.state.hintShown) stars = 3;
        else if (this.state.lives >= 1) stars = 2;
        this.setLevelStars(this.state.selectedDifficulty, this.state.currentLevelIndex, stars);
      }
    }
    this.showScreen('level-screen');
    this.renderLevels();
  }

  // === CONFETTI ===
  launchConfetti() {
    const canvas = document.getElementById('confetti-canvas');
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const pieces = [];
    const colors = ['#6C5CE7', '#00B894', '#FDCB6E', '#FF6B6B', '#a29bfe', '#55efc4', '#fd79a8'];

    for (let i = 0; i < 80; i++) {
      pieces.push({
        x: Math.random() * canvas.width,
        y: -20 - Math.random() * 200,
        w: 6 + Math.random() * 6,
        h: 10 + Math.random() * 8,
        color: colors[Math.floor(Math.random() * colors.length)],
        vy: 2 + Math.random() * 3,
        vx: (Math.random() - 0.5) * 4,
        rotation: Math.random() * 360,
        rotSpeed: (Math.random() - 0.5) * 10
      });
    }

    let frame = 0;
    const maxFrames = 150;

    const animate = () => {
      if (frame > maxFrames) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        return;
      }

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      pieces.forEach(p => {
        p.y += p.vy;
        p.x += p.vx;
        p.rotation += p.rotSpeed;
        p.vy += 0.05;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation * Math.PI / 180);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = Math.max(0, 1 - frame / maxFrames);
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      });

      frame++;
      requestAnimationFrame(animate);
    };

    animate();
  }
}

// === INIT ===
window.game = new Game();
