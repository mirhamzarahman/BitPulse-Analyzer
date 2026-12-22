# ⚡ BitPulse Analyzer

A lightweight binary analysis tool that identifies active bit patterns from digital values using optimized bit manipulation techniques.

---

## 📌 Project Overview

**BitPulse Analyzer** is a conceptual software utility designed to analyze binary data states efficiently. It counts active binary signals (`1` bits) inside numerical data and helps understand how information is represented at the hardware level.

This project demonstrates how low-level programming concepts can be transformed into practical monitoring and diagnostic tools.

---

## 🌍 Real-World Conceptual Scenario

Modern systems process millions of binary states every second:

- Network packet flags
- Hardware sensor statuses
- Permission systems
- Device configuration bits
- Embedded system signals

BitPulse Analyzer helps developers quickly understand how many active states exist inside a binary value.

Example:

A smart device sends a status code:

```
10110100
```

The analyzer detects:

```
Active signals: 4
Inactive signals: 4
```

---

# 🧠 Core Concept

The project is based on **bit manipulation**.

Every integer is stored internally as binary:

Example:

```
Number: 11

Binary:
1011
```

The tool counts how many `1` values exist in this binary representation.

---

# ⚙️ How The System Works

1. Receive a decimal number.
2. Convert the number into binary representation internally.
3. Check active bits.
4. Count every enabled (`1`) bit.
5. Return the total active bit count.

---

# 🚀 Algorithm Used

## Brian Kernighan's Bit Counting Algorithm

Instead of checking every bit manually, the algorithm removes one active bit during every operation.

Formula:

```javascript
number = number & (number - 1)
```

Each execution removes the lowest set bit.

Example:

```
1011

1011 & 1010 = 1010

1010 & 1001 = 1000

1000 & 0111 = 0000
```

Number of operations = Number of active bits.

---

# 🪜 Step-by-Step Logic

Example Input:

```
11
```

Binary:

```
1011
```

Process:

```
Count = 0

1011 → remove 1 → Count = 1
1010 → remove 1 → Count = 2
1000 → remove 1 → Count = 3
0000 → stop
```

Output:

```
3
```

---

# ✨ Key Features

- ⚡ Fast binary bit counting
- 🧩 Uses optimized bit manipulation
- 📊 Helps visualize binary states
- 💻 Simple and reusable implementation
- 🧠 Demonstrates hardware-level computing concepts

---

# 📌 Example Usage

### Input

```text
2147483645
```

Binary:

```text
1111111111111111111111111111101
```

Output:

```text
30
```

Explanation:

The binary value contains 30 active bits.

---

# ⏱️ Complexity Analysis

| Metric | Complexity |
|---|---|
| Time Complexity | O(number of set bits) |
| Space Complexity | O(1) |

The algorithm is efficient because it only loops through existing `1` bits.

---

# 🛠️ Technologies Used

- JavaScript (ES6+)
- Bitwise Operators
- Binary Number Representation
- Algorithm Optimization Concepts

---

# 📂 Project Structure

```
bitpulse-analyzer/
│
├── src/
│   └── bitCounter.js
│
├── README.md
│
└── package.json
```

---

# ▶️ How To Run

Clone the repository:

```bash
git clone https://github.com/mirhamzarahman/bitpulse-analyzer.git
```

Go inside the project:

```bash
cd bitpulse-analyzer
```

Run:

```bash
node src/bitCounter.js
```

---

# 📚 Learning Outcomes

After completing this project, you will understand:

- How computers store numbers in binary
- How bitwise operators work
- How to optimize repetitive operations
- How low-level concepts power real software systems
- How algorithms can become practical developer tools

---

# 🔮 Future Improvements

Possible upgrades:

- Add graphical binary visualization
- Support multiple number analysis
- Create a web dashboard
- Add binary conversion tools
- Add hardware signal simulation mode
- Export analysis reports

---

# 📄 License

This project is licensed under the **MIT License**.

You are free to use, modify, and distribute this project with proper attribution.
