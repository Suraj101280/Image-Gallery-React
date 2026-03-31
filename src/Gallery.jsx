import LightGallery from 'lightgallery/react';

// import styles
import 'lightgallery/css/lightgallery.css';
import 'lightgallery/css/lg-zoom.css';
import 'lightgallery/css/lg-thumbnail.css';
import 'lightgallery/css/lg-autoplay.css';
import 'lightgallery/css/lg-fullscreen.css';
import 'lightgallery/css/lg-share.css';
import 'lightgallery/css/lg-rotate.css';


// import plugins if you need
import lgThumbnail from 'lightgallery/plugins/thumbnail';
import lgZoom from 'lightgallery/plugins/zoom';
import lgAutoplay from 'lightgallery/plugins/autoplay'
import lgFullscreen from 'lightgallery/plugins/fullscreen';
import lgShare from 'lightgallery/plugins/share';
import lgRotate from 'lightgallery/plugins/rotate';

const images = [
    { src: "/1.jpg", alt: "Flag of India" },
    { src: "/2.jpg", alt: "2" },
    { src: "/3.jpg", alt: "3" },
    { src: "/4.jpg", alt: "4", },
    { src: "/5.jpg", alt: "5", },
    { src: "/6.jpg", alt: "6", },
    { src: "/7.jpg", alt: "7", },
    { src: "/8.jpg", alt: "8", },
    { src: "/9.jpg", alt: "9", },
    { src: "/10.jpg", alt: "10", },
    { src: "/11.jpg", alt: "11", },
    { src: "/12.jpg", alt: "12", },
    { src: "/13.jpg", alt: "13", },
    { src: "/14.jpg", alt: "14", },
    { src: "/15.jpg", alt: "15", },
    { src: "/16.jpg", alt: "16", },
    { src: "/17.jpg", alt: "17", },
    { src: "/18.jpg", alt: "18", },
    { src: "/19.jpg", alt: "19", },
    {src:"/alireza-eskandari.jpg",alt:"alireza-eskandari"},
    {src:"/aminnaderloei.jpg",alt:"aminnaderloei"},
    {src:"/artworkbyumair.jpg",alt:"artworkbyumair"},
    {src:"/bardia-golzar.jpg",alt:"bardia-golzar"},
    {src:"/cheese-photography.jpg",alt:"cheese-photography"},
    {src:"/dhanno.jpg",alt:"dhanno"},
    {src:"/dhanno1.jpg",alt:"dhanno1"},
    {src:"/dhanno2.jpg",alt:"dhanno2"},
    {src:"/dhanno3.jpg",alt:"dhanno3"},
    {src:"/dhanno4.jpg",alt:"dhanno4"},
    {src:"/farhan-khan.jpg",alt:"farhan-khan"},
    {src:"/fashionable-girl.jpg",alt:"fashionable-girl"},
    {src:"/girl-with-cocktail.jpg",alt:"girl-with-cocktail"},
    {src:"/iman-rafiey.jpg",alt:"iman-rafiey"},
    {src:"/jay-ybarra.jpg",alt:"jay-ybarra"},
    {src:"/kolkatarchobiwala.jpg",alt:"kolkatarchobiwala"},
    {src:"/mahdi-chaghari.jpg",alt:"mahdi-chaghari"},
    {src:"/mahdi-chaghari1.jpg",alt:"mahdi-chaghari1"},
    {src:"/manishjangid.jpg",alt:"manishjangid"},
    {src:"/marlon-alves.jpg",alt:"marlon-alves"},
    {src:"/mvplus.jpg",alt:"mvplus"},
    {src:"/nguy-n-van-minh-v-ng.jpg",alt:"nguy-n-van-minh-v-ng"},
    {src:"/patricia-bozan.jpg",alt:"patricia-bozan"},
    {src:"/puja.jpg",alt:"puja"},
    {src:"/rman-heidary.jpg",alt:"rman-heidary"},
    {src:"/skgphotography.jpg",alt:"skgphotography"},
    {src:"/thelazyartist.jpg",alt:"thelazyartist"},
    {src:"/upenderphotography.jpg",alt:"upenderphotography"},
    {src:"/xavier-pereira.jpg",alt:"xavier-pereira"},

    {src:"/upenderphotography.jpg",alt:"upenderphotography"},
    {src:"/xavier-pereira.jpg",alt:"xavier-pereira"},
]

export function Gallery() {
    const onInit = () => {
        console.log('lightGallery has been initialized');
    };
    return (
        <div className="App">
            <LightGallery
                onInit={onInit}
                speed={500}
                plugins={[lgThumbnail, lgZoom, lgAutoplay, lgFullscreen, lgRotate, lgShare]}
            >

                {images.map((image, index) => {
                    return (
                        <a href={image.src} key={index}>
                            <img alt={image.alt} src={image.src} />
                        </a>
                    )
                })}


            </LightGallery>
        </div>
    );
}
