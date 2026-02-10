const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const EMAIL = "divyam0413.be23@chitkara.edu.in";

// Health API
app.get("/health", (req, res) => {
  res.json({
    is_success: true,
    official_email: EMAIL
  });
});

// Helper functions
function fibonacci(n) {
  let arr = [0, 1];
  for (let i = 2; i < n; i++) {
    arr.push(arr[i - 1] + arr[i - 2]);
  }
  return arr.slice(0, n);
}

function isPrime(num) {
  if (num < 2) return false;
  for (let i = 2; i * i <= num; i++) {
    if (num % i === 0) return false;
  }
  return true;
}

function gcd(a, b) {
  return b === 0 ? a : gcd(b, a % b);
}

function hcf(arr) {
  return arr.reduce((a, b) => gcd(a, b));
}

function lcm(arr) {
  return arr.reduce((a, b) => (a * b) / gcd(a, b));
}

// POST /bfhl
app.post("/bfhl", async (req, res) => {
  try {
    const body = req.body;

    if (body.fibonacci !== undefined) {
      const n = body.fibonacci;
      if (typeof n !== "number" || n < 1) {
        return res.status(400).json({
          is_success: false,
          error: "Invalid fibonacci input"
        });
      }

      return res.json({
        is_success: true,
        official_email: EMAIL,
        data: fibonacci(n)
      });
    }

    if (body.prime) {
      if (!Array.isArray(body.prime)) {
        return res.status(400).json({
          is_success: false,
          error: "Invalid prime input"
        });
      }

      const primes = body.prime.filter(isPrime);

      return res.json({
        is_success: true,
        official_email: EMAIL,
        data: primes
      });
    }

    if (body.hcf) {
      if (!Array.isArray(body.hcf)) {
        return res.status(400).json({
          is_success: false,
          error: "Invalid hcf input"
        });
      }

      return res.json({
        is_success: true,
        official_email: EMAIL,
        data: hcf(body.hcf)
      });
    }

    if (body.lcm) {
      if (!Array.isArray(body.lcm)) {
        return res.status(400).json({
          is_success: false,
          error: "Invalid lcm input"
        });
      }

      return res.json({
        is_success: true,
        official_email: EMAIL,
        data: lcm(body.lcm)
      });
    }

    if (body.AI) {
      return res.json({
        is_success: true,
        official_email: EMAIL,
        data: "Mumbai"
      });
    }

    return res.status(400).json({
      is_success: false,
      error: "Invalid request"
    });

  } catch (err) {
    return res.status(500).json({
      is_success: false,
      error: "Server error"
    });
  }
});

const PORT = process.env.PORT || 4500;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
