async function test() {
  try {
    const res = await fetch('http://localhost:5000/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        firstName: 'Dhanraj',
        lastName: 'Shitole',
        email: 'aarya14@gmail.com',
        password: 'Test@1234',
        role: 'patient'
      })
    });
    const data = await res.json();
    console.log('Status:', res.status);
    console.log('Response:', data);
  } catch (err) {
    console.error('Fetch error:', err.message);
  }
}

test();
