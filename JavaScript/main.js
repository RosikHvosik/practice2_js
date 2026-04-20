const draw = (dataForm) =>{
    const svg = d3.select("svg")
    let pict = drawSmile(svg)
    pict.attr("transform", `translate(${dataForm.cx.value}, ${dataForm.cy.value}) scale(${dataForm.Xscale.value},${dataForm.Yscale.value}) rotate(${dataForm.rotate.value})`)
}

const runAnimation = (dataForm) => {
    const svg = d3.select("svg")
    let pict = drawSmile(svg)
    
    let pathMoveEnabled = document.getElementById("enablePathMove").checked
    
    if (!pathMoveEnabled) {
        let startX = +dataForm.cx.value
        let startY = +dataForm.cy.value
        let startScaleX = +dataForm.Xscale.value
        let startScaleY = +dataForm.Yscale.value
        let startRotate = +dataForm.rotate.value
        
        let endX = +dataForm.cx_finish.value
        let endY = +dataForm.cy_finish.value
        let endScaleX = +dataForm.scaleX_finish.value
        let endScaleY = +dataForm.scaleY_finish.value
        let endRotate = +dataForm.rotate_finish.value
        
        let easingType = dataForm.easingType.value
        let easeFunc
        if (easingType == "elastic") easeFunc = d3.easeElastic
        else if (easingType == "bounce") easeFunc = d3.easeBounce
        else easeFunc = d3.easeLinear

        pict.transition()
            .duration(6000)
            .ease(easeFunc)
            .tween("transform", function() {
                return function(t) {
                    let currX = d3.interpolate(startX, endX)(t)
                    let currY = d3.interpolate(startY, endY)(t)
                    let currScaleX = d3.interpolate(startScaleX, endScaleX)(t)
                    let currScaleY = d3.interpolate(startScaleY, endScaleY)(t)
                    let currRotate = d3.interpolate(startRotate, endRotate)(t)
                    d3.select(this).attr("transform", `translate(${currX}, ${currY}) scale(${currScaleX},${currScaleY}) rotate(${currRotate})`)
                }
            })
    } else {
        let pathType = +dataForm.pathType.value
        let path = drawPath(pathType)
        
        let easingType = dataForm.easingType.value
        let easeFunc
        if (easingType == "elastic") easeFunc = d3.easeElastic
        else if (easingType == "bounce") easeFunc = d3.easeBounce
        else easeFunc = d3.easeLinear

        let pathNode = path.node()
        let length = pathNode.getTotalLength()
        
        pict.transition()
            .ease(easeFunc)
            .duration(6000)
            .tween("pathMove", function() {
                return function(t) {
                    let point = pathNode.getPointAtLength(t * length)
                    d3.select(this).attr("transform", `translate(${point.x},${point.y})`)
                }
            })
    }
}

const toggleAnimation = () =>{
    let enabled = document.getElementById("enableAnimation").checked

    document.getElementById("endCoords").style.display = enabled ? "block" : "none"
    document.getElementById("endScale").style.display = enabled ? "block" : "none"
    document.getElementById("endRotateBlock").style.display = enabled ? "block" : "none"
    document.getElementById("easingBlock").style.display = enabled ? "block" : "none"
    document.getElementById("pathMoveBlock").style.display = enabled ? "block" : "none"

    document.getElementById("drawbutton").style.display = enabled ? "none" : "inline-block"
    document.getElementById("animateBtnBlock").style.display = enabled ? "inline-block" : "none"
    
    if (!enabled) {
        document.getElementById("enablePathMove").checked = false
        togglePathMove()
    }
}

const togglePathMove = () => {
    let pathMoveEnabled = document.getElementById("enablePathMove").checked
    
    if (pathMoveEnabled) {
        document.getElementById("coordsBlock").style.display = "none"
        document.getElementById("pathBlock").style.display = "block"
        document.getElementById("endCoords").style.display = "none"
        document.getElementById("endScale").style.display = "none"
        document.getElementById("endRotateBlock").style.display = "none"
    } else {
        document.getElementById("coordsBlock").style.display = "block"
        document.getElementById("pathBlock").style.display = "none"
        document.getElementById("endCoords").style.display = "block"
        document.getElementById("endScale").style.display = "block"
        document.getElementById("endRotateBlock").style.display = "block"
    }
}

document.addEventListener("DOMContentLoaded", function(){
    const width = 600;
    const height = 600;
    const svg = d3.select("svg")
    .attr("width", width)
    .attr("height", height)
    .style("border", "1px solid black");

    let dataForm = document.getElementById("setting")
    
    document.getElementById("drawbutton").addEventListener('click', function(){
        draw(dataForm)
    })

    document.getElementById("enableAnimation").addEventListener('change', toggleAnimation)
    document.getElementById("enablePathMove").addEventListener('change', togglePathMove)
    
    document.getElementById("animateButton").addEventListener('click', function(){
        runAnimation(dataForm)
    })

    document.getElementById("clearButton").addEventListener('click', function(){
        svg.selectAll('*').remove()
    })
})