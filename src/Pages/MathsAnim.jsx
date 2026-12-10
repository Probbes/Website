import { useState } from 'react'
import { Slider, Switch } from '@mui/material'
import './MathsAnim.css'
import { Mafs, Coordinates, Plot, Transform, useMovablePoint, Point, MovablePoint, Theme, Line } from "mafs"

export function MathsAnim() {
    // store as strings so typing "." or "-" works
    const [a, setA] = useState("1")
    const [b, setB] = useState("0")
    const [c, setC] = useState("0")
    const [showDer, setShowDer] = useState(false)
    const [showTan, setShowTan] = useState(false)

    // safely parse into numbers for the math
    const toNumber = (val) => {
        const n = parseFloat(val)
        return isNaN(n) ? 0 : n
    }

    const sep = useMovablePoint([0, 0], {
        constrain: ([x, y]) => [x, func(x)],
    })

    const func = (x) => toNumber(a) * x ** 2 + toNumber(b) * x + toNumber(c)
    const funcder = (x) => toNumber(a) * 2 * x + toNumber(b)
    const tang = (x) => funcder(sep.x) * (x - sep.x) + func(sep.x)

    const x1 = -b / (2 * a)

    return (

        <div className='block'>
            <div className='info'>
                a =
                <input value={a} onChange={(e) => setA(e.target.value)} size={4} />
                <Slider sx={{ width: "50%", padding: "0px" }} aria-label="a" min={-10} max={10} step={0.1} value={a} onChange={(_, newValue) => setA(String(newValue))} /> <br />
                b = <input value={b} onChange={(e) => setB(e.target.value)} size={4} />
                <Slider sx={{ width: "50%", padding: "0px" }} aria-label="b" min={-10} max={10} step={0.1} value={b} onChange={(_, newValue) => setB(String(newValue))} /> <br />
                c = <input value={c} onChange={(e) => setC(e.target.value)} size={4} />
                <Slider sx={{ width: "50%", padding: "0px" }} aria-label="c" min={-10} max={10} step={0.1} value={c} onChange={(_, newValue) => setC(String(newValue))} />
                <br />
                <h3>f(x) = {a}·x² + {b}·x + {c}</h3>
                <h3>f'(x) = {a * 2}·x + {b}</h3>

                Dérivée : <Switch onChange={() => setShowDer(!showDer)} /> <br />
                Tangente : <Switch onChange={() => setShowTan(!showTan)} />
            </div>


            <div className='Mafs'>
                <Mafs zoom={{ min: 0.2, max: 2 }}>
                    <Coordinates.Cartesian subdivisions={2} />
                    <Plot.OfX y={func} color='orange' />
                    {showDer && (<><Plot.OfX y={funcder} color='cyan' />
                        <Point x={x1} y={0} color='red' />
                        <Point x={x1} y={a * x1 ** 2 + b * x1 + toNumber(c)} color='red' />
                        <Line.Segment point1={[x1, 0]} point2={[x1, func(x1)]} style='dashed' color='red' />
                    </>)}
                    {showTan && (<> {sep.element} <Plot.OfX y={tang} color="green" /> </>)}
                </Mafs>
            </div>
        </div>
    )
}