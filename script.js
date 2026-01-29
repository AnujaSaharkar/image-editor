const filterContainer=document.querySelector('.filtercontainer')
const imginput=document.querySelector('#image-input')
const imageCanvas=document.querySelector('#imgCanvas')
const canvasContext=imageCanvas.getContext('2d')
const imagePlaceholder=document.querySelector('.placeholder')
const resetbtn=document.querySelector('#resetbtn')
const downloadbtn=document.querySelector('#downloadbtn')
const presetContainer=document.querySelector('.presets')

let image=null
let file=null

let filters={
    brightness:{
        value:100,
        min:0,
        max:200,
        unit:"%"
    },

    saturate:{
        value:100,
        min:0,
        max:200,
        unit:"%"
    },
    contrast:{
        value:100,
        min:0,
        max:200,
        unit:"%"
    },

    huerotate:{
        value:0,
        min:0,
        max:360,
        unit:"deg"
    },

    blur:{
        value:0,
        min:0,
        max:20,
        unit:"px"
    },

    grayscale:{
        value:0,
        min:0,
        max:100,
        unit:"%"
    },

    sepia:{
        value:0,
        min:0,
        max:100,
        unit:"%"
    },

    opacity:{
        value:100,
        min:0,
        max:100,
        unit:"%"
    },

    invert:{
        value:0,
        min:0,
        max:100,
        unit:"%"
    },
}

function filterCreation(name,unit,value,min,max){
    const div=document.createElement('div')
    div.classList.add('filter')

    const input=document.createElement('input')
    input.id=name
    input.value=value
    input.min=min
    input.max=max
    input.type='range'

    const p=document.createElement('p')
    p.innerText=name

    
    div.appendChild(p)
    div.appendChild(input)

    input.addEventListener('input',(dets)=>{
        filters[ name ].value=input.value
        applyFilter()
    })

    return div
}

 
function createFilter(){
    Object.keys(filters).forEach(key =>{
    const filterElement=filterCreation(key,filters[ key ].unit,filters[ key ].value,filters[ key ].min,filters[ key ].max)
    filterContainer.appendChild(filterElement)
})
}
createFilter()



imginput.addEventListener('change',(dets)=>{
    file=dets.target.files[0]
    imageCanvas.style.display='block'
    imagePlaceholder.style.display='none'

    const img=new Image()
    img.src=URL.createObjectURL(file)

    img.onload=()=>{
        image=img
        imageCanvas.width=img.width
        imageCanvas.height=img.height
        canvasContext.drawImage(img,0,0)
    }
    
})

function applyFilter(){
    if (!image) return

    canvasContext.filter =
        `brightness(${filters.brightness.value}${filters.brightness.unit}) ` +
        `contrast(${filters.contrast.value}${filters.contrast.unit}) ` +
        `saturate(${filters.saturate.value}${filters.saturate.unit}) ` +
        `hue-rotate(${filters.huerotate.value}${filters.huerotate.unit}) ` +
        `blur(${filters.blur.value}${filters.blur.unit}) ` +
        `grayscale(${filters.grayscale.value}${filters.grayscale.unit}) ` +
        `sepia(${filters.sepia.value}${filters.sepia.unit}) ` +
        `invert(${filters.invert.value}${filters.invert.unit})`

    canvasContext.globalAlpha = filters.opacity.value / 100

    canvasContext.drawImage(image, 0, 0)

    canvasContext.globalAlpha = 1   // reset
}

resetbtn.addEventListener('click',()=>{
    filters={
    brightness:{
        value:100,
        min:0,
        max:200,
        unit:"%"
    },

    saturate:{
        value:100,
        min:0,
        max:200,
        unit:"%"
    },
    contrast:{
        value:100,
        min:0,
        max:200,
        unit:"%"
    },

    huerotate:{
        value:0,
        min:0,
        max:360,
        unit:"deg"
    },

    blur:{
        value:0,
        min:0,
        max:20,
        unit:"px"
    },

    grayscale:{
        value:0,
        min:0,
        max:100,
        unit:"%"
    },

    sepia:{
        value:0,
        min:0,
        max:100,
        unit:"%"
    },

    opacity:{
        value:100,
        min:0,
        max:100,
        unit:"%"
    },

    invert:{
        value:0,
        min:0,
        max:100,
        unit:"%"
    },
}

    applyFilter()
    filterContainer.innerHTML=''
    createFilter()
})

downloadbtn.addEventListener('click',()=>{
    const link=document.createElement('a')
        link.download='edited-image.png'
        link.href=imageCanvas.toDataURL()
        link.click()
})

const presets = {
    normal: {
        brightness: 100,
        contrast: 100,
        saturate: 100,
        huerotate: 0,
        blur: 0,
        grayscale: 0,
        sepia: 0,
        opacity: 100,
        invert: 0
    },

    vintage: {
        brightness: 105,
        contrast: 90,
        saturate: 80,
        huerotate: 10,
        blur: 0.5,
        grayscale: 10,
        sepia: 30,
        opacity: 100,
        invert: 0
    },

    oldschool: {
        brightness: 95,
        contrast: 110,
        saturate: 70,
        huerotate: -5,
        blur: 1,
        grayscale: 40,
        sepia: 60,
        opacity: 100,
        invert: 0
    },

    goldenglow: {
        brightness: 110,
        contrast: 105,
        saturate: 120,
        huerotate: 15,
        blur: 0,
        grayscale: 0,
        sepia: 20,
        opacity: 100,
        invert: 0
    },

    cinematic: {
        brightness: 95,
        contrast: 120,
        saturate: 110,
        huerotate: -10,
        blur: 0,
        grayscale: 0,
        sepia: 10,
        opacity: 100,
        invert: 0
    },

    faded: {
        brightness: 110,
        contrast: 80,
        saturate: 60,
        huerotate: 0,
        blur: 0,
        grayscale: 20,
        sepia: 15,
        opacity: 100,
        invert: 0
    },

    bw: {
        brightness: 100,
        contrast: 120,
        saturate: 0,
        huerotate: 0,
        blur: 0,
        grayscale: 100,
        sepia: 0,
        opacity: 100,
        invert: 0
    }
}

Object.keys(presets).forEach(preset=>{
    const presetbtn=document.createElement('button')
    presetbtn.classList.add('btn')
    presetbtn.innerText=preset
    presetContainer.appendChild(presetbtn)

    presetbtn.addEventListener('click',()=>{
        const presetfinal=presets[ preset ]

        Object.keys(presetfinal).forEach(filtername=>{
            filters[filtername].value=presetfinal[ filtername]
        })

        applyFilter()
        filterContainer.innerHTML=''
        createFilter()
    })
})

