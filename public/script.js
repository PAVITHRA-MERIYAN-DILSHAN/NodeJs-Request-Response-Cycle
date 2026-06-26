

async function m() {

    const data = {
        x: 10,
    }
    const y = new URLSearchParams(data);
    alert(y);

    const res = await fetch('http://localhost/m?' + y,
        {
            method: 'GET'

        }
    );

    const d = await res.json();
    console.log(d.msg);

}

async function n() {

    const data = {
        x: 10,
    }
 const y = JSON.stringify(data);

    const res = await fetch('http://localhost/n',
        {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: y,
        }
    );

    const d = await res.json();
    console.log(d.msg);
}
