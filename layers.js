ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:3857").setExtent([12122587.532513, -860087.526813, 12155447.446805, -841708.900331]);
var wms_layers = [];

var format_batasWilayahKuripan_0 = new ol.format.GeoJSON();
var features_batasWilayahKuripan_0 = format_batasWilayahKuripan_0.readFeatures(json_batasWilayahKuripan_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_batasWilayahKuripan_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_batasWilayahKuripan_0.addFeatures(features_batasWilayahKuripan_0);
var lyr_batasWilayahKuripan_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_batasWilayahKuripan_0, 
                style: style_batasWilayahKuripan_0,
                popuplayertitle: 'batasWilayahKuripan',
                interactive: true,
                title: '<img src="styles/legend/batasWilayahKuripan_0.png" /> batasWilayahKuripan'
            });

        var lyr_GoogleMaps_1 = new ol.layer.Tile({
            'title': 'Google Maps',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=m&x={x}&y={y}&z={z}'
            })
        });
var format_BatasKecamatanKesugihan_2 = new ol.format.GeoJSON();
var features_BatasKecamatanKesugihan_2 = format_BatasKecamatanKesugihan_2.readFeatures(json_BatasKecamatanKesugihan_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BatasKecamatanKesugihan_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BatasKecamatanKesugihan_2.addFeatures(features_BatasKecamatanKesugihan_2);
var lyr_BatasKecamatanKesugihan_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BatasKecamatanKesugihan_2, 
                style: style_BatasKecamatanKesugihan_2,
                popuplayertitle: 'BatasKecamatanKesugihan',
                interactive: true,
                title: '<img src="styles/legend/BatasKecamatanKesugihan_2.png" /> BatasKecamatanKesugihan'
            });
var format_desaKarangkandri_3 = new ol.format.GeoJSON();
var features_desaKarangkandri_3 = format_desaKarangkandri_3.readFeatures(json_desaKarangkandri_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_desaKarangkandri_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_desaKarangkandri_3.addFeatures(features_desaKarangkandri_3);
var lyr_desaKarangkandri_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_desaKarangkandri_3, 
                style: style_desaKarangkandri_3,
                popuplayertitle: 'desaKarangkandri',
                interactive: true,
                title: '<img src="styles/legend/desaKarangkandri_3.png" /> desaKarangkandri'
            });
var format_desaBulupayung_4 = new ol.format.GeoJSON();
var features_desaBulupayung_4 = format_desaBulupayung_4.readFeatures(json_desaBulupayung_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_desaBulupayung_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_desaBulupayung_4.addFeatures(features_desaBulupayung_4);
var lyr_desaBulupayung_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_desaBulupayung_4, 
                style: style_desaBulupayung_4,
                popuplayertitle: 'desaBulupayung',
                interactive: true,
                title: '<img src="styles/legend/desaBulupayung_4.png" /> desaBulupayung'
            });
var format_desaKeleng_5 = new ol.format.GeoJSON();
var features_desaKeleng_5 = format_desaKeleng_5.readFeatures(json_desaKeleng_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_desaKeleng_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_desaKeleng_5.addFeatures(features_desaKeleng_5);
var lyr_desaKeleng_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_desaKeleng_5, 
                style: style_desaKeleng_5,
                popuplayertitle: 'desaKeleng',
                interactive: true,
                title: '<img src="styles/legend/desaKeleng_5.png" /> desaKeleng'
            });
var format_desaPlanjan_6 = new ol.format.GeoJSON();
var features_desaPlanjan_6 = format_desaPlanjan_6.readFeatures(json_desaPlanjan_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_desaPlanjan_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_desaPlanjan_6.addFeatures(features_desaPlanjan_6);
var lyr_desaPlanjan_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_desaPlanjan_6, 
                style: style_desaPlanjan_6,
                popuplayertitle: 'desaPlanjan',
                interactive: true,
                title: '<img src="styles/legend/desaPlanjan_6.png" /> desaPlanjan'
            });
var format_desaCiwuni_7 = new ol.format.GeoJSON();
var features_desaCiwuni_7 = format_desaCiwuni_7.readFeatures(json_desaCiwuni_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_desaCiwuni_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_desaCiwuni_7.addFeatures(features_desaCiwuni_7);
var lyr_desaCiwuni_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_desaCiwuni_7, 
                style: style_desaCiwuni_7,
                popuplayertitle: 'desaCiwuni',
                interactive: true,
                title: '<img src="styles/legend/desaCiwuni_7.png" /> desaCiwuni'
            });
var format_desaKarangjengkol_8 = new ol.format.GeoJSON();
var features_desaKarangjengkol_8 = format_desaKarangjengkol_8.readFeatures(json_desaKarangjengkol_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_desaKarangjengkol_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_desaKarangjengkol_8.addFeatures(features_desaKarangjengkol_8);
var lyr_desaKarangjengkol_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_desaKarangjengkol_8, 
                style: style_desaKarangjengkol_8,
                popuplayertitle: 'desaKarangjengkol',
                interactive: true,
                title: '<img src="styles/legend/desaKarangjengkol_8.png" /> desaKarangjengkol'
            });
var format_desaKalisabuk_9 = new ol.format.GeoJSON();
var features_desaKalisabuk_9 = format_desaKalisabuk_9.readFeatures(json_desaKalisabuk_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_desaKalisabuk_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_desaKalisabuk_9.addFeatures(features_desaKalisabuk_9);
var lyr_desaKalisabuk_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_desaKalisabuk_9, 
                style: style_desaKalisabuk_9,
                popuplayertitle: 'desaKalisabuk',
                interactive: true,
                title: '<img src="styles/legend/desaKalisabuk_9.png" /> desaKalisabuk'
            });
var format_desaKesugihanKidul_10 = new ol.format.GeoJSON();
var features_desaKesugihanKidul_10 = format_desaKesugihanKidul_10.readFeatures(json_desaKesugihanKidul_10, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_desaKesugihanKidul_10 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_desaKesugihanKidul_10.addFeatures(features_desaKesugihanKidul_10);
var lyr_desaKesugihanKidul_10 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_desaKesugihanKidul_10, 
                style: style_desaKesugihanKidul_10,
                popuplayertitle: 'desaKesugihanKidul',
                interactive: true,
                title: '<img src="styles/legend/desaKesugihanKidul_10.png" /> desaKesugihanKidul'
            });
var format_desaPersanggahan_11 = new ol.format.GeoJSON();
var features_desaPersanggahan_11 = format_desaPersanggahan_11.readFeatures(json_desaPersanggahan_11, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_desaPersanggahan_11 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_desaPersanggahan_11.addFeatures(features_desaPersanggahan_11);
var lyr_desaPersanggahan_11 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_desaPersanggahan_11, 
                style: style_desaPersanggahan_11,
                popuplayertitle: 'desaPersanggahan',
                interactive: true,
                title: '<img src="styles/legend/desaPersanggahan_11.png" /> desaPersanggahan'
            });
var format_desaSlarang_12 = new ol.format.GeoJSON();
var features_desaSlarang_12 = format_desaSlarang_12.readFeatures(json_desaSlarang_12, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_desaSlarang_12 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_desaSlarang_12.addFeatures(features_desaSlarang_12);
var lyr_desaSlarang_12 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_desaSlarang_12, 
                style: style_desaSlarang_12,
                popuplayertitle: 'desaSlarang',
                interactive: true,
                title: '<img src="styles/legend/desaSlarang_12.png" /> desaSlarang'
            });
var format_desaDondong_13 = new ol.format.GeoJSON();
var features_desaDondong_13 = format_desaDondong_13.readFeatures(json_desaDondong_13, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_desaDondong_13 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_desaDondong_13.addFeatures(features_desaDondong_13);
var lyr_desaDondong_13 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_desaDondong_13, 
                style: style_desaDondong_13,
                popuplayertitle: 'desaDondong',
                interactive: true,
                title: '<img src="styles/legend/desaDondong_13.png" /> desaDondong'
            });
var format_desaKuripanKidul_14 = new ol.format.GeoJSON();
var features_desaKuripanKidul_14 = format_desaKuripanKidul_14.readFeatures(json_desaKuripanKidul_14, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_desaKuripanKidul_14 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_desaKuripanKidul_14.addFeatures(features_desaKuripanKidul_14);
var lyr_desaKuripanKidul_14 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_desaKuripanKidul_14, 
                style: style_desaKuripanKidul_14,
                popuplayertitle: 'desaKuripanKidul',
                interactive: true,
                title: '<img src="styles/legend/desaKuripanKidul_14.png" /> desaKuripanKidul'
            });
var format_batas_sawah_15 = new ol.format.GeoJSON();
var features_batas_sawah_15 = format_batas_sawah_15.readFeatures(json_batas_sawah_15, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_batas_sawah_15 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_batas_sawah_15.addFeatures(features_batas_sawah_15);
var lyr_batas_sawah_15 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_batas_sawah_15,
maxResolution:3.080491276748816,
 minResolution:1.1201786460904786,

                style: style_batas_sawah_15,
                popuplayertitle: 'batas_sawah',
                interactive: true,
                title: '<img src="styles/legend/batas_sawah_15.png" /> batas_sawah'
            });
var format_DusunJatiSari_16 = new ol.format.GeoJSON();
var features_DusunJatiSari_16 = format_DusunJatiSari_16.readFeatures(json_DusunJatiSari_16, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_DusunJatiSari_16 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_DusunJatiSari_16.addFeatures(features_DusunJatiSari_16);
var lyr_DusunJatiSari_16 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_DusunJatiSari_16,
maxResolution:7.00111653806549,
 minResolution:5.600893230452393,

                style: style_DusunJatiSari_16,
                popuplayertitle: 'Dusun JatiSari',
                interactive: true,
                title: '<img src="styles/legend/DusunJatiSari_16.png" /> Dusun JatiSari'
            });
var format_DusunWungusanggar_17 = new ol.format.GeoJSON();
var features_DusunWungusanggar_17 = format_DusunWungusanggar_17.readFeatures(json_DusunWungusanggar_17, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_DusunWungusanggar_17 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_DusunWungusanggar_17.addFeatures(features_DusunWungusanggar_17);
var lyr_DusunWungusanggar_17 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_DusunWungusanggar_17,
maxResolution:7.00111653806549,
 minResolution:5.600893230452393,

                style: style_DusunWungusanggar_17,
                popuplayertitle: 'Dusun Wungusanggar',
                interactive: true,
                title: '<img src="styles/legend/DusunWungusanggar_17.png" /> Dusun Wungusanggar'
            });
var format_DusunKuripanLor_18 = new ol.format.GeoJSON();
var features_DusunKuripanLor_18 = format_DusunKuripanLor_18.readFeatures(json_DusunKuripanLor_18, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_DusunKuripanLor_18 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_DusunKuripanLor_18.addFeatures(features_DusunKuripanLor_18);
var lyr_DusunKuripanLor_18 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_DusunKuripanLor_18,
maxResolution:7.00111653806549,
 minResolution:5.600893230452393,

                style: style_DusunKuripanLor_18,
                popuplayertitle: 'Dusun Kuripan Lor',
                interactive: true,
                title: '<img src="styles/legend/DusunKuripanLor_18.png" /> Dusun Kuripan Lor'
            });
var format_DusunSumurGemuling_19 = new ol.format.GeoJSON();
var features_DusunSumurGemuling_19 = format_DusunSumurGemuling_19.readFeatures(json_DusunSumurGemuling_19, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_DusunSumurGemuling_19 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_DusunSumurGemuling_19.addFeatures(features_DusunSumurGemuling_19);
var lyr_DusunSumurGemuling_19 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_DusunSumurGemuling_19,
maxResolution:7.00111653806549,
 minResolution:5.600893230452393,

                style: style_DusunSumurGemuling_19,
                popuplayertitle: 'Dusun Sumur Gemuling',
                interactive: true,
                title: '<img src="styles/legend/DusunSumurGemuling_19.png" /> Dusun Sumur Gemuling'
            });
var format_DusunTetanggung_20 = new ol.format.GeoJSON();
var features_DusunTetanggung_20 = format_DusunTetanggung_20.readFeatures(json_DusunTetanggung_20, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_DusunTetanggung_20 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_DusunTetanggung_20.addFeatures(features_DusunTetanggung_20);
var lyr_DusunTetanggung_20 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_DusunTetanggung_20,
maxResolution:7.00111653806549,
 minResolution:5.600893230452393,

                style: style_DusunTetanggung_20,
                popuplayertitle: 'Dusun Tetanggung',
                interactive: true,
                title: '<img src="styles/legend/DusunTetanggung_20.png" /> Dusun Tetanggung'
            });
var format_batas_rw_21 = new ol.format.GeoJSON();
var features_batas_rw_21 = format_batas_rw_21.readFeatures(json_batas_rw_21, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_batas_rw_21 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_batas_rw_21.addFeatures(features_batas_rw_21);
var lyr_batas_rw_21 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_batas_rw_21,
maxResolution:5.320848568929773,
 minResolution:4.200669922839294,

                style: style_batas_rw_21,
                popuplayertitle: 'batas_rw',
                interactive: true,
    title: 'batas_rw<br />\
    <img src="styles/legend/batas_rw_21_0.png" /> rw 1<br />\
    <img src="styles/legend/batas_rw_21_1.png" /> rw 10<br />\
    <img src="styles/legend/batas_rw_21_2.png" /> rw 2<br />\
    <img src="styles/legend/batas_rw_21_3.png" /> rw 3<br />\
    <img src="styles/legend/batas_rw_21_4.png" /> rw 4<br />\
    <img src="styles/legend/batas_rw_21_5.png" /> rw 5<br />\
    <img src="styles/legend/batas_rw_21_6.png" /> rw 6<br />\
    <img src="styles/legend/batas_rw_21_7.png" /> rw 7<br />\
    <img src="styles/legend/batas_rw_21_8.png" /> rw 8<br />\
    <img src="styles/legend/batas_rw_21_9.png" /> rw 9<br />\
    <img src="styles/legend/batas_rw_21_10.png" /> <br />' });
var format_batas_rt_22 = new ol.format.GeoJSON();
var features_batas_rt_22 = format_batas_rt_22.readFeatures(json_batas_rt_22, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_batas_rt_22 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_batas_rt_22.addFeatures(features_batas_rt_22);
var lyr_batas_rt_22 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_batas_rt_22,
maxResolution:4.200669922839294,
 minResolution:0.9801563153291686,

                style: style_batas_rt_22,
                popuplayertitle: 'batas_rt',
                interactive: true,
    title: 'batas_rt<br />\
    <img src="styles/legend/batas_rt_22_0.png" /> 5/6<br />\
    <img src="styles/legend/batas_rt_22_1.png" /> rt 1/1<br />\
    <img src="styles/legend/batas_rt_22_2.png" /> rt 1/10<br />\
    <img src="styles/legend/batas_rt_22_3.png" /> rt 1/2<br />\
    <img src="styles/legend/batas_rt_22_4.png" /> rt 1/3<br />\
    <img src="styles/legend/batas_rt_22_5.png" /> rt 1/4<br />\
    <img src="styles/legend/batas_rt_22_6.png" /> rt 1/5<br />\
    <img src="styles/legend/batas_rt_22_7.png" /> rt 1/6<br />\
    <img src="styles/legend/batas_rt_22_8.png" /> rt 1/7<br />\
    <img src="styles/legend/batas_rt_22_9.png" /> rt 1/9<br />\
    <img src="styles/legend/batas_rt_22_10.png" /> rt 2/1<br />\
    <img src="styles/legend/batas_rt_22_11.png" /> rt 2/10<br />\
    <img src="styles/legend/batas_rt_22_12.png" /> rt 2/2<br />\
    <img src="styles/legend/batas_rt_22_13.png" /> rt 2/3<br />\
    <img src="styles/legend/batas_rt_22_14.png" /> rt 2/4<br />\
    <img src="styles/legend/batas_rt_22_15.png" /> rt 2/5<br />\
    <img src="styles/legend/batas_rt_22_16.png" /> rt 2/6<br />\
    <img src="styles/legend/batas_rt_22_17.png" /> rt 2/7<br />\
    <img src="styles/legend/batas_rt_22_18.png" /> rt 2/8<br />\
    <img src="styles/legend/batas_rt_22_19.png" /> rt 2/9<br />\
    <img src="styles/legend/batas_rt_22_20.png" /> rt 3/1<br />\
    <img src="styles/legend/batas_rt_22_21.png" /> rt 3/10<br />\
    <img src="styles/legend/batas_rt_22_22.png" /> rt 3/2<br />\
    <img src="styles/legend/batas_rt_22_23.png" /> rt 3/3<br />\
    <img src="styles/legend/batas_rt_22_24.png" /> rt 3/4<br />\
    <img src="styles/legend/batas_rt_22_25.png" /> rt 3/5<br />\
    <img src="styles/legend/batas_rt_22_26.png" /> rt 3/6<br />\
    <img src="styles/legend/batas_rt_22_27.png" /> rt 3/7<br />\
    <img src="styles/legend/batas_rt_22_28.png" /> rt 3/8<br />\
    <img src="styles/legend/batas_rt_22_29.png" /> rt 3/9<br />\
    <img src="styles/legend/batas_rt_22_30.png" /> rt 4/1<br />\
    <img src="styles/legend/batas_rt_22_31.png" /> rt 4/10<br />\
    <img src="styles/legend/batas_rt_22_32.png" /> rt 4/2<br />\
    <img src="styles/legend/batas_rt_22_33.png" /> rt 4/3<br />\
    <img src="styles/legend/batas_rt_22_34.png" /> rt 4/4<br />\
    <img src="styles/legend/batas_rt_22_35.png" /> rt 4/5<br />\
    <img src="styles/legend/batas_rt_22_36.png" /> rt 4/6<br />\
    <img src="styles/legend/batas_rt_22_37.png" /> rt 4/8<br />\
    <img src="styles/legend/batas_rt_22_38.png" /> rt 5/1<br />\
    <img src="styles/legend/batas_rt_22_39.png" /> rt 5/4<br />\
    <img src="styles/legend/batas_rt_22_40.png" /> rt 5/5<br />\
    <img src="styles/legend/batas_rt_22_41.png" /> rt 6/6<br />\
    <img src="styles/legend/batas_rt_22_42.png" /> rt 7/6<br />' });
var format_poligonlapangan_23 = new ol.format.GeoJSON();
var features_poligonlapangan_23 = format_poligonlapangan_23.readFeatures(json_poligonlapangan_23, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_poligonlapangan_23 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_poligonlapangan_23.addFeatures(features_poligonlapangan_23);
var lyr_poligonlapangan_23 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_poligonlapangan_23, 
                style: style_poligonlapangan_23,
                popuplayertitle: 'poligonlapangan',
                interactive: true,
                title: '<img src="styles/legend/poligonlapangan_23.png" /> poligonlapangan'
            });
var format_poligonpendidikan_24 = new ol.format.GeoJSON();
var features_poligonpendidikan_24 = format_poligonpendidikan_24.readFeatures(json_poligonpendidikan_24, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_poligonpendidikan_24 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_poligonpendidikan_24.addFeatures(features_poligonpendidikan_24);
var lyr_poligonpendidikan_24 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_poligonpendidikan_24, 
                style: style_poligonpendidikan_24,
                popuplayertitle: 'poligonpendidikan',
                interactive: true,
                title: '<img src="styles/legend/poligonpendidikan_24.png" /> poligonpendidikan'
            });
var format_polygonBangunan_25 = new ol.format.GeoJSON();
var features_polygonBangunan_25 = format_polygonBangunan_25.readFeatures(json_polygonBangunan_25, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_polygonBangunan_25 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_polygonBangunan_25.addFeatures(features_polygonBangunan_25);
var lyr_polygonBangunan_25 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_polygonBangunan_25, 
                style: style_polygonBangunan_25,
                popuplayertitle: 'polygonBangunan',
                interactive: true,
                title: '<img src="styles/legend/polygonBangunan_25.png" /> polygonBangunan'
            });
var format_Sungaii_26 = new ol.format.GeoJSON();
var features_Sungaii_26 = format_Sungaii_26.readFeatures(json_Sungaii_26, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Sungaii_26 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Sungaii_26.addFeatures(features_Sungaii_26);
var lyr_Sungaii_26 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Sungaii_26, 
                style: style_Sungaii_26,
                popuplayertitle: 'Sungaii',
                interactive: true,
                title: '<img src="styles/legend/Sungaii_26.png" /> Sungaii'
            });
var format_jalangang_27 = new ol.format.GeoJSON();
var features_jalangang_27 = format_jalangang_27.readFeatures(json_jalangang_27, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_jalangang_27 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_jalangang_27.addFeatures(features_jalangang_27);
var lyr_jalangang_27 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_jalangang_27, 
                style: style_jalangang_27,
                popuplayertitle: 'jalan gang',
                interactive: true,
                title: '<img src="styles/legend/jalangang_27.png" /> jalan gang'
            });
var format_jalandesa_28 = new ol.format.GeoJSON();
var features_jalandesa_28 = format_jalandesa_28.readFeatures(json_jalandesa_28, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_jalandesa_28 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_jalandesa_28.addFeatures(features_jalandesa_28);
var lyr_jalandesa_28 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_jalandesa_28, 
                style: style_jalandesa_28,
                popuplayertitle: 'jalan desa',
                interactive: true,
                title: '<img src="styles/legend/jalandesa_28.png" /> jalan desa'
            });
var format_jalanraya_29 = new ol.format.GeoJSON();
var features_jalanraya_29 = format_jalanraya_29.readFeatures(json_jalanraya_29, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_jalanraya_29 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_jalanraya_29.addFeatures(features_jalanraya_29);
var lyr_jalanraya_29 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_jalanraya_29, 
                style: style_jalanraya_29,
                popuplayertitle: 'jalan raya',
                interactive: true,
                title: '<img src="styles/legend/jalanraya_29.png" /> jalan raya'
            });
var format_PointRumah_30 = new ol.format.GeoJSON();
var features_PointRumah_30 = format_PointRumah_30.readFeatures(json_PointRumah_30, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PointRumah_30 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PointRumah_30.addFeatures(features_PointRumah_30);
var lyr_PointRumah_30 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PointRumah_30, 
                style: style_PointRumah_30,
                popuplayertitle: 'Point Rumah',
                interactive: true,
                title: '<img src="styles/legend/PointRumah_30.png" /> Point Rumah'
            });
var format_PointTokodanJasa_31 = new ol.format.GeoJSON();
var features_PointTokodanJasa_31 = format_PointTokodanJasa_31.readFeatures(json_PointTokodanJasa_31, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PointTokodanJasa_31 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PointTokodanJasa_31.addFeatures(features_PointTokodanJasa_31);
var lyr_PointTokodanJasa_31 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PointTokodanJasa_31, 
                style: style_PointTokodanJasa_31,
                popuplayertitle: 'Point Toko dan Jasa',
                interactive: true,
                title: '<img src="styles/legend/PointTokodanJasa_31.png" /> Point Toko dan Jasa'
            });
var format_PointKuliner_32 = new ol.format.GeoJSON();
var features_PointKuliner_32 = format_PointKuliner_32.readFeatures(json_PointKuliner_32, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PointKuliner_32 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PointKuliner_32.addFeatures(features_PointKuliner_32);
var lyr_PointKuliner_32 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PointKuliner_32, 
                style: style_PointKuliner_32,
                popuplayertitle: 'Point Kuliner',
                interactive: true,
                title: '<img src="styles/legend/PointKuliner_32.png" /> Point Kuliner'
            });
var format_PointKolamRenang_33 = new ol.format.GeoJSON();
var features_PointKolamRenang_33 = format_PointKolamRenang_33.readFeatures(json_PointKolamRenang_33, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PointKolamRenang_33 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PointKolamRenang_33.addFeatures(features_PointKolamRenang_33);
var lyr_PointKolamRenang_33 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PointKolamRenang_33, 
                style: style_PointKolamRenang_33,
                popuplayertitle: 'Point Kolam Renang',
                interactive: true,
                title: '<img src="styles/legend/PointKolamRenang_33.png" /> Point Kolam Renang'
            });
var format_PointTPU_34 = new ol.format.GeoJSON();
var features_PointTPU_34 = format_PointTPU_34.readFeatures(json_PointTPU_34, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PointTPU_34 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PointTPU_34.addFeatures(features_PointTPU_34);
var lyr_PointTPU_34 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PointTPU_34, 
                style: style_PointTPU_34,
                popuplayertitle: 'Point TPU',
                interactive: true,
                title: '<img src="styles/legend/PointTPU_34.png" /> Point TPU'
            });
var format_PointLapangan_35 = new ol.format.GeoJSON();
var features_PointLapangan_35 = format_PointLapangan_35.readFeatures(json_PointLapangan_35, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PointLapangan_35 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PointLapangan_35.addFeatures(features_PointLapangan_35);
var lyr_PointLapangan_35 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PointLapangan_35, 
                style: style_PointLapangan_35,
                popuplayertitle: 'Point Lapangan',
                interactive: true,
                title: '<img src="styles/legend/PointLapangan_35.png" /> Point Lapangan'
            });
var format_PointKeagaman_36 = new ol.format.GeoJSON();
var features_PointKeagaman_36 = format_PointKeagaman_36.readFeatures(json_PointKeagaman_36, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PointKeagaman_36 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PointKeagaman_36.addFeatures(features_PointKeagaman_36);
var lyr_PointKeagaman_36 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PointKeagaman_36, 
                style: style_PointKeagaman_36,
                popuplayertitle: 'Point Keagaman',
                interactive: true,
                title: '<img src="styles/legend/PointKeagaman_36.png" /> Point Keagaman'
            });
var format_PointPasardanbelanja_37 = new ol.format.GeoJSON();
var features_PointPasardanbelanja_37 = format_PointPasardanbelanja_37.readFeatures(json_PointPasardanbelanja_37, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PointPasardanbelanja_37 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PointPasardanbelanja_37.addFeatures(features_PointPasardanbelanja_37);
var lyr_PointPasardanbelanja_37 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PointPasardanbelanja_37, 
                style: style_PointPasardanbelanja_37,
                popuplayertitle: 'Point Pasar dan belanja',
                interactive: true,
                title: '<img src="styles/legend/PointPasardanbelanja_37.png" /> Point Pasar dan belanja'
            });
var format_PointPendidikan_38 = new ol.format.GeoJSON();
var features_PointPendidikan_38 = format_PointPendidikan_38.readFeatures(json_PointPendidikan_38, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PointPendidikan_38 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PointPendidikan_38.addFeatures(features_PointPendidikan_38);
var lyr_PointPendidikan_38 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PointPendidikan_38, 
                style: style_PointPendidikan_38,
                popuplayertitle: 'Point Pendidikan',
                interactive: true,
                title: '<img src="styles/legend/PointPendidikan_38.png" /> Point Pendidikan'
            });
var format_PointKesehatan_39 = new ol.format.GeoJSON();
var features_PointKesehatan_39 = format_PointKesehatan_39.readFeatures(json_PointKesehatan_39, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PointKesehatan_39 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PointKesehatan_39.addFeatures(features_PointKesehatan_39);
var lyr_PointKesehatan_39 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PointKesehatan_39, 
                style: style_PointKesehatan_39,
                popuplayertitle: 'Point Kesehatan',
                interactive: true,
                title: '<img src="styles/legend/PointKesehatan_39.png" /> Point Kesehatan'
            });
var format_PointBalaiDesa_40 = new ol.format.GeoJSON();
var features_PointBalaiDesa_40 = format_PointBalaiDesa_40.readFeatures(json_PointBalaiDesa_40, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PointBalaiDesa_40 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PointBalaiDesa_40.addFeatures(features_PointBalaiDesa_40);
var lyr_PointBalaiDesa_40 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PointBalaiDesa_40, 
                style: style_PointBalaiDesa_40,
                popuplayertitle: 'Point BalaiDesa',
                interactive: true,
                title: '<img src="styles/legend/PointBalaiDesa_40.png" /> Point BalaiDesa'
            });
var format_desaKuripan_41 = new ol.format.GeoJSON();
var features_desaKuripan_41 = format_desaKuripan_41.readFeatures(json_desaKuripan_41, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_desaKuripan_41 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_desaKuripan_41.addFeatures(features_desaKuripan_41);
var lyr_desaKuripan_41 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_desaKuripan_41, 
                style: style_desaKuripan_41,
                popuplayertitle: 'desaKuripan',
                interactive: true,
                title: '<img src="styles/legend/desaKuripan_41.png" /> desaKuripan'
            });
var format_polygondesajangrana_42 = new ol.format.GeoJSON();
var features_polygondesajangrana_42 = format_polygondesajangrana_42.readFeatures(json_polygondesajangrana_42, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_polygondesajangrana_42 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_polygondesajangrana_42.addFeatures(features_polygondesajangrana_42);
var lyr_polygondesajangrana_42 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_polygondesajangrana_42, 
                style: style_polygondesajangrana_42,
                popuplayertitle: 'polygon desa jangrana',
                interactive: true,
                title: '<img src="styles/legend/polygondesajangrana_42.png" /> polygon desa jangrana'
            });
var format_jalandesajangrana_43 = new ol.format.GeoJSON();
var features_jalandesajangrana_43 = format_jalandesajangrana_43.readFeatures(json_jalandesajangrana_43, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_jalandesajangrana_43 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_jalandesajangrana_43.addFeatures(features_jalandesajangrana_43);
var lyr_jalandesajangrana_43 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_jalandesajangrana_43, 
                style: style_jalandesajangrana_43,
                popuplayertitle: 'jalan desa jangrana',
                interactive: true,
                title: '<img src="styles/legend/jalandesajangrana_43.png" /> jalan desa jangrana'
            });
var format_PointDesaJangrana_44 = new ol.format.GeoJSON();
var features_PointDesaJangrana_44 = format_PointDesaJangrana_44.readFeatures(json_PointDesaJangrana_44, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PointDesaJangrana_44 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PointDesaJangrana_44.addFeatures(features_PointDesaJangrana_44);
var lyr_PointDesaJangrana_44 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PointDesaJangrana_44, 
                style: style_PointDesaJangrana_44,
                popuplayertitle: 'PointDesaJangrana',
                interactive: true,
                title: '<img src="styles/legend/PointDesaJangrana_44.png" /> PointDesaJangrana'
            });
var format_desaJangrana_45 = new ol.format.GeoJSON();
var features_desaJangrana_45 = format_desaJangrana_45.readFeatures(json_desaJangrana_45, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_desaJangrana_45 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_desaJangrana_45.addFeatures(features_desaJangrana_45);
var lyr_desaJangrana_45 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_desaJangrana_45, 
                style: style_desaJangrana_45,
                popuplayertitle: 'desaJangrana',
                interactive: true,
                title: '<img src="styles/legend/desaJangrana_45.png" /> desaJangrana'
            });
var format_polygondesamenganti_46 = new ol.format.GeoJSON();
var features_polygondesamenganti_46 = format_polygondesamenganti_46.readFeatures(json_polygondesamenganti_46, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_polygondesamenganti_46 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_polygondesamenganti_46.addFeatures(features_polygondesamenganti_46);
var lyr_polygondesamenganti_46 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_polygondesamenganti_46, 
                style: style_polygondesamenganti_46,
                popuplayertitle: 'polygon desa menganti',
                interactive: true,
                title: '<img src="styles/legend/polygondesamenganti_46.png" /> polygon desa menganti'
            });
var format_jalandesamenganti_47 = new ol.format.GeoJSON();
var features_jalandesamenganti_47 = format_jalandesamenganti_47.readFeatures(json_jalandesamenganti_47, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_jalandesamenganti_47 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_jalandesamenganti_47.addFeatures(features_jalandesamenganti_47);
var lyr_jalandesamenganti_47 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_jalandesamenganti_47, 
                style: style_jalandesamenganti_47,
                popuplayertitle: 'jalan desa menganti',
                interactive: true,
                title: '<img src="styles/legend/jalandesamenganti_47.png" /> jalan desa menganti'
            });
var format_PointDesaMenganti_48 = new ol.format.GeoJSON();
var features_PointDesaMenganti_48 = format_PointDesaMenganti_48.readFeatures(json_PointDesaMenganti_48, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PointDesaMenganti_48 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PointDesaMenganti_48.addFeatures(features_PointDesaMenganti_48);
var lyr_PointDesaMenganti_48 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PointDesaMenganti_48, 
                style: style_PointDesaMenganti_48,
                popuplayertitle: 'PointDesaMenganti',
                interactive: true,
                title: '<img src="styles/legend/PointDesaMenganti_48.png" /> PointDesaMenganti'
            });
var format_desaMenganti_49 = new ol.format.GeoJSON();
var features_desaMenganti_49 = format_desaMenganti_49.readFeatures(json_desaMenganti_49, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_desaMenganti_49 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_desaMenganti_49.addFeatures(features_desaMenganti_49);
var lyr_desaMenganti_49 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_desaMenganti_49, 
                style: style_desaMenganti_49,
                popuplayertitle: 'desaMenganti',
                interactive: true,
                title: '<img src="styles/legend/desaMenganti_49.png" /> desaMenganti'
            });
var format_polygondesakesugihan_50 = new ol.format.GeoJSON();
var features_polygondesakesugihan_50 = format_polygondesakesugihan_50.readFeatures(json_polygondesakesugihan_50, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_polygondesakesugihan_50 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_polygondesakesugihan_50.addFeatures(features_polygondesakesugihan_50);
var lyr_polygondesakesugihan_50 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_polygondesakesugihan_50, 
                style: style_polygondesakesugihan_50,
                popuplayertitle: 'polygon desa kesugihan',
                interactive: true,
                title: '<img src="styles/legend/polygondesakesugihan_50.png" /> polygon desa kesugihan'
            });
var format_jalandesakesugihan_51 = new ol.format.GeoJSON();
var features_jalandesakesugihan_51 = format_jalandesakesugihan_51.readFeatures(json_jalandesakesugihan_51, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_jalandesakesugihan_51 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_jalandesakesugihan_51.addFeatures(features_jalandesakesugihan_51);
var lyr_jalandesakesugihan_51 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_jalandesakesugihan_51, 
                style: style_jalandesakesugihan_51,
                popuplayertitle: 'jalan desa kesugihan',
                interactive: true,
                title: '<img src="styles/legend/jalandesakesugihan_51.png" /> jalan desa kesugihan'
            });
var format_PointDesaKesugihan_52 = new ol.format.GeoJSON();
var features_PointDesaKesugihan_52 = format_PointDesaKesugihan_52.readFeatures(json_PointDesaKesugihan_52, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PointDesaKesugihan_52 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PointDesaKesugihan_52.addFeatures(features_PointDesaKesugihan_52);
var lyr_PointDesaKesugihan_52 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PointDesaKesugihan_52, 
                style: style_PointDesaKesugihan_52,
                popuplayertitle: 'PointDesaKesugihan',
                interactive: true,
                title: '<img src="styles/legend/PointDesaKesugihan_52.png" /> PointDesaKesugihan'
            });
var format_sungaiDesaKesugihan_53 = new ol.format.GeoJSON();
var features_sungaiDesaKesugihan_53 = format_sungaiDesaKesugihan_53.readFeatures(json_sungaiDesaKesugihan_53, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_sungaiDesaKesugihan_53 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_sungaiDesaKesugihan_53.addFeatures(features_sungaiDesaKesugihan_53);
var lyr_sungaiDesaKesugihan_53 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_sungaiDesaKesugihan_53, 
                style: style_sungaiDesaKesugihan_53,
                popuplayertitle: 'sungaiDesaKesugihan',
                interactive: true,
                title: '<img src="styles/legend/sungaiDesaKesugihan_53.png" /> sungaiDesaKesugihan'
            });
var format_desaKesugihan_54 = new ol.format.GeoJSON();
var features_desaKesugihan_54 = format_desaKesugihan_54.readFeatures(json_desaKesugihan_54, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_desaKesugihan_54 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_desaKesugihan_54.addFeatures(features_desaKesugihan_54);
var lyr_desaKesugihan_54 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_desaKesugihan_54, 
                style: style_desaKesugihan_54,
                popuplayertitle: 'desaKesugihan',
                interactive: true,
                title: '<img src="styles/legend/desaKesugihan_54.png" /> desaKesugihan'
            });

lyr_batasWilayahKuripan_0.setVisible(true);lyr_GoogleMaps_1.setVisible(true);lyr_BatasKecamatanKesugihan_2.setVisible(true);lyr_desaKarangkandri_3.setVisible(true);lyr_desaBulupayung_4.setVisible(true);lyr_desaKeleng_5.setVisible(true);lyr_desaPlanjan_6.setVisible(true);lyr_desaCiwuni_7.setVisible(true);lyr_desaKarangjengkol_8.setVisible(true);lyr_desaKalisabuk_9.setVisible(true);lyr_desaKesugihanKidul_10.setVisible(true);lyr_desaPersanggahan_11.setVisible(true);lyr_desaSlarang_12.setVisible(true);lyr_desaDondong_13.setVisible(true);lyr_desaKuripanKidul_14.setVisible(true);lyr_batas_sawah_15.setVisible(true);lyr_DusunJatiSari_16.setVisible(true);lyr_DusunWungusanggar_17.setVisible(true);lyr_DusunKuripanLor_18.setVisible(true);lyr_DusunSumurGemuling_19.setVisible(true);lyr_DusunTetanggung_20.setVisible(true);lyr_batas_rw_21.setVisible(true);lyr_batas_rt_22.setVisible(true);lyr_poligonlapangan_23.setVisible(true);lyr_poligonpendidikan_24.setVisible(true);lyr_polygonBangunan_25.setVisible(true);lyr_Sungaii_26.setVisible(true);lyr_jalangang_27.setVisible(true);lyr_jalandesa_28.setVisible(true);lyr_jalanraya_29.setVisible(true);lyr_PointRumah_30.setVisible(true);lyr_PointTokodanJasa_31.setVisible(true);lyr_PointKuliner_32.setVisible(true);lyr_PointKolamRenang_33.setVisible(true);lyr_PointTPU_34.setVisible(true);lyr_PointLapangan_35.setVisible(true);lyr_PointKeagaman_36.setVisible(true);lyr_PointPasardanbelanja_37.setVisible(true);lyr_PointPendidikan_38.setVisible(true);lyr_PointKesehatan_39.setVisible(true);lyr_PointBalaiDesa_40.setVisible(true);lyr_desaKuripan_41.setVisible(true);lyr_polygondesajangrana_42.setVisible(true);lyr_jalandesajangrana_43.setVisible(true);lyr_PointDesaJangrana_44.setVisible(true);lyr_desaJangrana_45.setVisible(true);lyr_polygondesamenganti_46.setVisible(true);lyr_jalandesamenganti_47.setVisible(true);lyr_PointDesaMenganti_48.setVisible(true);lyr_desaMenganti_49.setVisible(true);lyr_polygondesakesugihan_50.setVisible(true);lyr_jalandesakesugihan_51.setVisible(true);lyr_PointDesaKesugihan_52.setVisible(true);lyr_sungaiDesaKesugihan_53.setVisible(true);lyr_desaKesugihan_54.setVisible(true);
var layersList = [lyr_batasWilayahKuripan_0,lyr_GoogleMaps_1,lyr_BatasKecamatanKesugihan_2,lyr_desaKarangkandri_3,lyr_desaBulupayung_4,lyr_desaKeleng_5,lyr_desaPlanjan_6,lyr_desaCiwuni_7,lyr_desaKarangjengkol_8,lyr_desaKalisabuk_9,lyr_desaKesugihanKidul_10,lyr_desaPersanggahan_11,lyr_desaSlarang_12,lyr_desaDondong_13,lyr_desaKuripanKidul_14,lyr_batas_sawah_15,lyr_DusunJatiSari_16,lyr_DusunWungusanggar_17,lyr_DusunKuripanLor_18,lyr_DusunSumurGemuling_19,lyr_DusunTetanggung_20,lyr_batas_rw_21,lyr_batas_rt_22,lyr_poligonlapangan_23,lyr_poligonpendidikan_24,lyr_polygonBangunan_25,lyr_Sungaii_26,lyr_jalangang_27,lyr_jalandesa_28,lyr_jalanraya_29,lyr_PointRumah_30,lyr_PointTokodanJasa_31,lyr_PointKuliner_32,lyr_PointKolamRenang_33,lyr_PointTPU_34,lyr_PointLapangan_35,lyr_PointKeagaman_36,lyr_PointPasardanbelanja_37,lyr_PointPendidikan_38,lyr_PointKesehatan_39,lyr_PointBalaiDesa_40,lyr_desaKuripan_41,lyr_polygondesajangrana_42,lyr_jalandesajangrana_43,lyr_PointDesaJangrana_44,lyr_desaJangrana_45,lyr_polygondesamenganti_46,lyr_jalandesamenganti_47,lyr_PointDesaMenganti_48,lyr_desaMenganti_49,lyr_polygondesakesugihan_50,lyr_jalandesakesugihan_51,lyr_PointDesaKesugihan_52,lyr_sungaiDesaKesugihan_53,lyr_desaKesugihan_54];
lyr_batasWilayahKuripan_0.set('fieldAliases', {'fid': 'fid', 'ori_name': 'ori_name', 'kode_kec': 'kode_kec', 'kode_kd': 'kode_kd', 'kode_kk': 'kode_kk', 'kode_pro': 'kode_pro', 'tipe_kd': 'tipe_kd', 'kecamata': 'kecamata', 'kel_desa': 'kel_desa', 'kab_kota': 'kab_kota', 'provinsi': 'provinsi', 'jenis_kd': 'jenis_kd', 'nama': 'nama', 'label': 'label', });
lyr_BatasKecamatanKesugihan_2.set('fieldAliases', {'fid': 'fid', 'ori_name': 'ori_name', 'kode_kec': 'kode_kec', 'kode_kd': 'kode_kd', 'kode_kk': 'kode_kk', 'kode_pro': 'kode_pro', 'tipe_kd': 'tipe_kd', 'kecamata': 'kecamata', 'kel_desa': 'kel_desa', 'kab_kota': 'kab_kota', 'provinsi': 'provinsi', 'jenis_kd': 'jenis_kd', 'nama': 'nama', 'label': 'label', 'luas': 'luas', 'jumlah pen': 'jumlah pen', });
lyr_desaKarangkandri_3.set('fieldAliases', {'fid': 'fid', 'ori_name': 'ori_name', 'kode_kec': 'kode_kec', 'kode_kd': 'kode_kd', 'kode_kk': 'kode_kk', 'kode_pro': 'kode_pro', 'tipe_kd': 'tipe_kd', 'kecamata': 'kecamata', 'kel_desa': 'kel_desa', 'kab_kota': 'kab_kota', 'provinsi': 'provinsi', 'jenis_kd': 'jenis_kd', 'nama': 'nama', 'label': 'label', 'luas': 'luas', 'jumlah pen': 'jumlah pen', });
lyr_desaBulupayung_4.set('fieldAliases', {'fid': 'fid', 'ori_name': 'ori_name', 'kode_kec': 'kode_kec', 'kode_kd': 'kode_kd', 'kode_kk': 'kode_kk', 'kode_pro': 'kode_pro', 'tipe_kd': 'tipe_kd', 'kecamata': 'kecamata', 'kel_desa': 'kel_desa', 'kab_kota': 'kab_kota', 'provinsi': 'provinsi', 'jenis_kd': 'jenis_kd', 'nama': 'nama', 'label': 'label', 'luas': 'luas', });
lyr_desaKeleng_5.set('fieldAliases', {'fid': 'fid', 'ori_name': 'ori_name', 'kode_kec': 'kode_kec', 'kode_kd': 'kode_kd', 'kode_kk': 'kode_kk', 'kode_pro': 'kode_pro', 'tipe_kd': 'tipe_kd', 'kecamata': 'kecamata', 'kel_desa': 'kel_desa', 'kab_kota': 'kab_kota', 'provinsi': 'provinsi', 'jenis_kd': 'jenis_kd', 'nama': 'nama', 'label': 'label', 'luas': 'luas', });
lyr_desaPlanjan_6.set('fieldAliases', {'fid': 'fid', 'ori_name': 'ori_name', 'kode_kec': 'kode_kec', 'kode_kd': 'kode_kd', 'kode_kk': 'kode_kk', 'kode_pro': 'kode_pro', 'tipe_kd': 'tipe_kd', 'kecamata': 'kecamata', 'kel_desa': 'kel_desa', 'kab_kota': 'kab_kota', 'provinsi': 'provinsi', 'jenis_kd': 'jenis_kd', 'nama': 'nama', 'label': 'label', 'luas': 'luas', });
lyr_desaCiwuni_7.set('fieldAliases', {'fid': 'fid', 'ori_name': 'ori_name', 'kode_kec': 'kode_kec', 'kode_kd': 'kode_kd', 'kode_kk': 'kode_kk', 'kode_pro': 'kode_pro', 'tipe_kd': 'tipe_kd', 'kecamata': 'kecamata', 'kel_desa': 'kel_desa', 'kab_kota': 'kab_kota', 'provinsi': 'provinsi', 'jenis_kd': 'jenis_kd', 'nama': 'nama', 'label': 'label', 'luas': 'luas', });
lyr_desaKarangjengkol_8.set('fieldAliases', {'fid': 'fid', 'ori_name': 'ori_name', 'kode_kec': 'kode_kec', 'kode_kd': 'kode_kd', 'kode_kk': 'kode_kk', 'kode_pro': 'kode_pro', 'tipe_kd': 'tipe_kd', 'kecamata': 'kecamata', 'kel_desa': 'kel_desa', 'kab_kota': 'kab_kota', 'provinsi': 'provinsi', 'jenis_kd': 'jenis_kd', 'nama': 'nama', 'label': 'label', 'luas': 'luas', });
lyr_desaKalisabuk_9.set('fieldAliases', {'fid': 'fid', 'ori_name': 'ori_name', 'kode_kec': 'kode_kec', 'kode_kd': 'kode_kd', 'kode_kk': 'kode_kk', 'kode_pro': 'kode_pro', 'tipe_kd': 'tipe_kd', 'kecamata': 'kecamata', 'kel_desa': 'kel_desa', 'kab_kota': 'kab_kota', 'provinsi': 'provinsi', 'jenis_kd': 'jenis_kd', 'nama': 'nama', 'label': 'label', 'luas': 'luas', });
lyr_desaKesugihanKidul_10.set('fieldAliases', {'fid': 'fid', 'ori_name': 'ori_name', 'kode_kec': 'kode_kec', 'kode_kd': 'kode_kd', 'kode_kk': 'kode_kk', 'kode_pro': 'kode_pro', 'tipe_kd': 'tipe_kd', 'kecamata': 'kecamata', 'kel_desa': 'kel_desa', 'kab_kota': 'kab_kota', 'provinsi': 'provinsi', 'jenis_kd': 'jenis_kd', 'nama': 'nama', 'label': 'label', 'luas': 'luas', });
lyr_desaPersanggahan_11.set('fieldAliases', {'fid': 'fid', 'ori_name': 'ori_name', 'kode_kec': 'kode_kec', 'kode_kd': 'kode_kd', 'kode_kk': 'kode_kk', 'kode_pro': 'kode_pro', 'tipe_kd': 'tipe_kd', 'kecamata': 'kecamata', 'kel_desa': 'kel_desa', 'kab_kota': 'kab_kota', 'provinsi': 'provinsi', 'jenis_kd': 'jenis_kd', 'nama': 'nama', 'label': 'label', 'luas': 'luas', });
lyr_desaSlarang_12.set('fieldAliases', {'fid': 'fid', 'ori_name': 'ori_name', 'kode_kec': 'kode_kec', 'kode_kd': 'kode_kd', 'kode_kk': 'kode_kk', 'kode_pro': 'kode_pro', 'tipe_kd': 'tipe_kd', 'kecamata': 'kecamata', 'kel_desa': 'kel_desa', 'kab_kota': 'kab_kota', 'provinsi': 'provinsi', 'jenis_kd': 'jenis_kd', 'nama': 'nama', 'label': 'label', 'luas': 'luas', });
lyr_desaDondong_13.set('fieldAliases', {'fid': 'fid', 'ori_name': 'ori_name', 'kode_kec': 'kode_kec', 'kode_kd': 'kode_kd', 'kode_kk': 'kode_kk', 'kode_pro': 'kode_pro', 'tipe_kd': 'tipe_kd', 'kecamata': 'kecamata', 'kel_desa': 'kel_desa', 'kab_kota': 'kab_kota', 'provinsi': 'provinsi', 'jenis_kd': 'jenis_kd', 'nama': 'nama', 'label': 'label', 'luas': 'luas', });
lyr_desaKuripanKidul_14.set('fieldAliases', {'fid': 'fid', 'ori_name': 'ori_name', 'kode_kec': 'kode_kec', 'kode_kd': 'kode_kd', 'kode_kk': 'kode_kk', 'kode_pro': 'kode_pro', 'tipe_kd': 'tipe_kd', 'kecamata': 'kecamata', 'kel_desa': 'kel_desa', 'kab_kota': 'kab_kota', 'provinsi': 'provinsi', 'jenis_kd': 'jenis_kd', 'nama': 'nama', 'label': 'label', 'luas': 'luas', });
lyr_batas_sawah_15.set('fieldAliases', {'id': 'id', 'nama': 'nama', 'kedalaman': 'kedalaman', 'panjang': 'panjang', 'lebar': 'lebar', });
lyr_DusunJatiSari_16.set('fieldAliases', {'id': 'id', 'nama': 'nama', 'jumlah rt': 'jumlah rt', 'luas': 'luas', });
lyr_DusunWungusanggar_17.set('fieldAliases', {'id': 'id', 'nama': 'nama', 'jumlah rt': 'jumlah rt', 'luas': 'luas', });
lyr_DusunKuripanLor_18.set('fieldAliases', {'id': 'id', 'nama': 'nama', 'jml rt': 'jml rt', 'luas': 'luas', });
lyr_DusunSumurGemuling_19.set('fieldAliases', {'id': 'id', 'nama': 'nama', 'jml rt': 'jml rt', 'luas': 'luas', });
lyr_DusunTetanggung_20.set('fieldAliases', {'id': 'id', 'nama': 'nama', 'jml rt': 'jml rt', 'luas': 'luas', });
lyr_batas_rw_21.set('fieldAliases', {'id': 'id', 'nama': 'nama', 'luas': 'luas', });
lyr_batas_rt_22.set('fieldAliases', {'id': 'id', 'nama': 'nama', 'luas': 'luas', });
lyr_poligonlapangan_23.set('fieldAliases', {'id': 'id', 'nama': 'nama', 'luas': 'luas', });
lyr_poligonpendidikan_24.set('fieldAliases', {'id': 'id', 'nama': 'nama', 'luas': 'luas', });
lyr_polygonBangunan_25.set('fieldAliases', {'full_id': 'full_id', 'osm_id': 'osm_id', 'osm_type': 'osm_type', 'building': 'building', 'website': 'website', 'toilets_un': 'toilets_un', 'toilets_ac': 'toilets_ac', 'toilets': 'toilets', 'shop': 'shop', 'operator': 'operator', 'brand_wiki': 'brand_wiki', 'brand': 'brand', 'religion': 'religion', 'name': 'name', 'amenity': 'amenity', });
lyr_Sungaii_26.set('fieldAliases', {'id': 'id', 'nama': 'nama', 'kedalama': 'kedalama', 'jarak': 'jarak', 'lebar': 'lebar', });
lyr_jalangang_27.set('fieldAliases', {'id': 'id', 'jl gang': 'jl gang', 'jarak': 'jarak', 'lebar': 'lebar', 'jenis': 'jenis', });
lyr_jalandesa_28.set('fieldAliases', {'id': 'id', 'jalan': 'jalan', 'jarak': 'jarak', 'lebar': 'lebar', 'jenis': 'jenis', });
lyr_jalanraya_29.set('fieldAliases', {'id': 'id', 'jalan desa': 'jalan desa', 'jarak jl': 'jarak jl', 'lebar jl': 'lebar jl', 'jenis jl': 'jenis jl', });
lyr_PointRumah_30.set('fieldAliases', {'id': 'id', 'nama': 'nama', 'alamat': 'alamat', });
lyr_PointTokodanJasa_31.set('fieldAliases', {'id': 'id', 'nama': 'nama', 'alamat': 'alamat', });
lyr_PointKuliner_32.set('fieldAliases', {'id': 'id', 'nama': 'nama', 'alamat': 'alamat', });
lyr_PointKolamRenang_33.set('fieldAliases', {'id': 'id', 'nama': 'nama', 'alamat': 'alamat', });
lyr_PointTPU_34.set('fieldAliases', {'id': 'id', 'nama': 'nama', 'alamat': 'alamat', });
lyr_PointLapangan_35.set('fieldAliases', {'id': 'id', 'nama': 'nama', 'alamat': 'alamat', });
lyr_PointKeagaman_36.set('fieldAliases', {'id': 'id', 'nama': 'nama', 'alamat': 'alamat', });
lyr_PointPasardanbelanja_37.set('fieldAliases', {'id': 'id', 'nama': 'nama', 'alamat': 'alamat', });
lyr_PointPendidikan_38.set('fieldAliases', {'id': 'id', 'nama': 'nama', 'alamat': 'alamat', });
lyr_PointKesehatan_39.set('fieldAliases', {'id': 'id', 'nama': 'nama', 'alamat': 'alamat', });
lyr_PointBalaiDesa_40.set('fieldAliases', {'id': 'id', 'nama': 'nama', 'alamat': 'alamat', });
lyr_desaKuripan_41.set('fieldAliases', {'fid': 'fid', 'ori_name': 'ori_name', 'kode_kec': 'kode_kec', 'kode_kd': 'kode_kd', 'kode_kk': 'kode_kk', 'kode_pro': 'kode_pro', 'tipe_kd': 'tipe_kd', 'kecamata': 'kecamata', 'kel_desa': 'kel_desa', 'kab_kota': 'kab_kota', 'provinsi': 'provinsi', 'jenis_kd': 'jenis_kd', 'nama': 'nama', 'label': 'label', 'luas': 'luas', });
lyr_polygondesajangrana_42.set('fieldAliases', {'FID': 'FID', });
lyr_jalandesajangrana_43.set('fieldAliases', {'FID': 'FID', });
lyr_PointDesaJangrana_44.set('fieldAliases', {'FID': 'FID', });
lyr_desaJangrana_45.set('fieldAliases', {'fid': 'fid', 'ori_name': 'ori_name', 'kode_kec': 'kode_kec', 'kode_kd': 'kode_kd', 'kode_kk': 'kode_kk', 'kode_pro': 'kode_pro', 'tipe_kd': 'tipe_kd', 'kecamata': 'kecamata', 'kel_desa': 'kel_desa', 'kab_kota': 'kab_kota', 'provinsi': 'provinsi', 'jenis_kd': 'jenis_kd', 'nama': 'nama', 'label': 'label', 'luas': 'luas', });
lyr_polygondesamenganti_46.set('fieldAliases', {'FID': 'FID', });
lyr_jalandesamenganti_47.set('fieldAliases', {'FID': 'FID', });
lyr_PointDesaMenganti_48.set('fieldAliases', {'FID': 'FID', });
lyr_desaMenganti_49.set('fieldAliases', {'fid': 'fid', 'ori_name': 'ori_name', 'kode_kec': 'kode_kec', 'kode_kd': 'kode_kd', 'kode_kk': 'kode_kk', 'kode_pro': 'kode_pro', 'tipe_kd': 'tipe_kd', 'kecamata': 'kecamata', 'kel_desa': 'kel_desa', 'kab_kota': 'kab_kota', 'provinsi': 'provinsi', 'jenis_kd': 'jenis_kd', 'nama': 'nama', 'label': 'label', 'luas': 'luas', });
lyr_polygondesakesugihan_50.set('fieldAliases', {'FID': 'FID', });
lyr_jalandesakesugihan_51.set('fieldAliases', {'FID': 'FID', });
lyr_PointDesaKesugihan_52.set('fieldAliases', {'FID': 'FID', });
lyr_sungaiDesaKesugihan_53.set('fieldAliases', {'full_id': 'full_id', 'osm_id': 'osm_id', 'osm_type': 'osm_type', 'waterway': 'waterway', 'tunnel': 'tunnel', 'layer': 'layer', 'source:name': 'source:name', 'name': 'name', 'designation': 'designation', 'boat': 'boat', });
lyr_desaKesugihan_54.set('fieldAliases', {'fid': 'fid', 'ori_name': 'ori_name', 'kode_kec': 'kode_kec', 'kode_kd': 'kode_kd', 'kode_kk': 'kode_kk', 'kode_pro': 'kode_pro', 'tipe_kd': 'tipe_kd', 'kecamata': 'kecamata', 'kel_desa': 'kel_desa', 'kab_kota': 'kab_kota', 'provinsi': 'provinsi', 'jenis_kd': 'jenis_kd', 'nama': 'nama', 'label': 'label', 'luas': 'luas', });
lyr_batasWilayahKuripan_0.set('fieldImages', {'fid': 'TextEdit', 'ori_name': 'TextEdit', 'kode_kec': 'TextEdit', 'kode_kd': 'TextEdit', 'kode_kk': 'TextEdit', 'kode_pro': 'TextEdit', 'tipe_kd': 'TextEdit', 'kecamata': 'TextEdit', 'kel_desa': 'TextEdit', 'kab_kota': 'TextEdit', 'provinsi': 'TextEdit', 'jenis_kd': 'TextEdit', 'nama': 'TextEdit', 'label': 'TextEdit', });
lyr_BatasKecamatanKesugihan_2.set('fieldImages', {'fid': 'TextEdit', 'ori_name': 'TextEdit', 'kode_kec': 'TextEdit', 'kode_kd': 'TextEdit', 'kode_kk': 'TextEdit', 'kode_pro': 'TextEdit', 'tipe_kd': 'TextEdit', 'kecamata': 'TextEdit', 'kel_desa': 'TextEdit', 'kab_kota': 'TextEdit', 'provinsi': 'TextEdit', 'jenis_kd': 'TextEdit', 'nama': 'TextEdit', 'label': 'TextEdit', 'luas': 'TextEdit', 'jumlah pen': 'Range', });
lyr_desaKarangkandri_3.set('fieldImages', {'fid': 'TextEdit', 'ori_name': 'TextEdit', 'kode_kec': 'TextEdit', 'kode_kd': 'TextEdit', 'kode_kk': 'TextEdit', 'kode_pro': 'TextEdit', 'tipe_kd': 'TextEdit', 'kecamata': 'TextEdit', 'kel_desa': 'TextEdit', 'kab_kota': 'TextEdit', 'provinsi': 'TextEdit', 'jenis_kd': 'TextEdit', 'nama': 'TextEdit', 'label': 'TextEdit', 'luas': 'TextEdit', 'jumlah pen': 'TextEdit', });
lyr_desaBulupayung_4.set('fieldImages', {'fid': 'TextEdit', 'ori_name': 'TextEdit', 'kode_kec': 'TextEdit', 'kode_kd': 'TextEdit', 'kode_kk': 'TextEdit', 'kode_pro': 'TextEdit', 'tipe_kd': 'TextEdit', 'kecamata': 'TextEdit', 'kel_desa': 'TextEdit', 'kab_kota': 'TextEdit', 'provinsi': 'TextEdit', 'jenis_kd': 'TextEdit', 'nama': 'TextEdit', 'label': 'TextEdit', 'luas': 'TextEdit', });
lyr_desaKeleng_5.set('fieldImages', {'fid': 'TextEdit', 'ori_name': 'TextEdit', 'kode_kec': 'TextEdit', 'kode_kd': 'TextEdit', 'kode_kk': 'TextEdit', 'kode_pro': 'TextEdit', 'tipe_kd': 'TextEdit', 'kecamata': 'TextEdit', 'kel_desa': 'TextEdit', 'kab_kota': 'TextEdit', 'provinsi': 'TextEdit', 'jenis_kd': 'TextEdit', 'nama': 'TextEdit', 'label': 'TextEdit', 'luas': 'TextEdit', });
lyr_desaPlanjan_6.set('fieldImages', {'fid': 'TextEdit', 'ori_name': 'TextEdit', 'kode_kec': 'TextEdit', 'kode_kd': 'TextEdit', 'kode_kk': 'TextEdit', 'kode_pro': 'TextEdit', 'tipe_kd': 'TextEdit', 'kecamata': 'TextEdit', 'kel_desa': 'TextEdit', 'kab_kota': 'TextEdit', 'provinsi': 'TextEdit', 'jenis_kd': 'TextEdit', 'nama': 'TextEdit', 'label': 'TextEdit', 'luas': 'TextEdit', });
lyr_desaCiwuni_7.set('fieldImages', {'fid': 'TextEdit', 'ori_name': 'TextEdit', 'kode_kec': 'TextEdit', 'kode_kd': 'TextEdit', 'kode_kk': 'TextEdit', 'kode_pro': 'TextEdit', 'tipe_kd': 'TextEdit', 'kecamata': 'TextEdit', 'kel_desa': 'TextEdit', 'kab_kota': 'TextEdit', 'provinsi': 'TextEdit', 'jenis_kd': 'TextEdit', 'nama': 'TextEdit', 'label': 'TextEdit', 'luas': 'TextEdit', });
lyr_desaKarangjengkol_8.set('fieldImages', {'fid': 'TextEdit', 'ori_name': 'TextEdit', 'kode_kec': 'TextEdit', 'kode_kd': 'TextEdit', 'kode_kk': 'TextEdit', 'kode_pro': 'TextEdit', 'tipe_kd': 'TextEdit', 'kecamata': 'TextEdit', 'kel_desa': 'TextEdit', 'kab_kota': 'TextEdit', 'provinsi': 'TextEdit', 'jenis_kd': 'TextEdit', 'nama': 'TextEdit', 'label': 'TextEdit', 'luas': 'TextEdit', });
lyr_desaKalisabuk_9.set('fieldImages', {'fid': 'TextEdit', 'ori_name': 'TextEdit', 'kode_kec': 'TextEdit', 'kode_kd': 'TextEdit', 'kode_kk': 'TextEdit', 'kode_pro': 'TextEdit', 'tipe_kd': 'TextEdit', 'kecamata': 'TextEdit', 'kel_desa': 'TextEdit', 'kab_kota': 'TextEdit', 'provinsi': 'TextEdit', 'jenis_kd': 'TextEdit', 'nama': 'TextEdit', 'label': 'TextEdit', 'luas': 'TextEdit', });
lyr_desaKesugihanKidul_10.set('fieldImages', {'fid': 'TextEdit', 'ori_name': 'TextEdit', 'kode_kec': 'TextEdit', 'kode_kd': 'TextEdit', 'kode_kk': 'TextEdit', 'kode_pro': 'TextEdit', 'tipe_kd': 'TextEdit', 'kecamata': 'TextEdit', 'kel_desa': 'TextEdit', 'kab_kota': 'TextEdit', 'provinsi': 'TextEdit', 'jenis_kd': 'TextEdit', 'nama': 'TextEdit', 'label': 'TextEdit', 'luas': 'TextEdit', });
lyr_desaPersanggahan_11.set('fieldImages', {'fid': 'TextEdit', 'ori_name': 'TextEdit', 'kode_kec': 'TextEdit', 'kode_kd': 'TextEdit', 'kode_kk': 'TextEdit', 'kode_pro': 'TextEdit', 'tipe_kd': 'TextEdit', 'kecamata': 'TextEdit', 'kel_desa': 'TextEdit', 'kab_kota': 'TextEdit', 'provinsi': 'TextEdit', 'jenis_kd': 'TextEdit', 'nama': 'TextEdit', 'label': 'TextEdit', 'luas': 'TextEdit', });
lyr_desaSlarang_12.set('fieldImages', {'fid': 'TextEdit', 'ori_name': 'TextEdit', 'kode_kec': 'TextEdit', 'kode_kd': 'TextEdit', 'kode_kk': 'TextEdit', 'kode_pro': 'TextEdit', 'tipe_kd': 'TextEdit', 'kecamata': 'TextEdit', 'kel_desa': 'TextEdit', 'kab_kota': 'TextEdit', 'provinsi': 'TextEdit', 'jenis_kd': 'TextEdit', 'nama': 'TextEdit', 'label': 'TextEdit', 'luas': 'TextEdit', });
lyr_desaDondong_13.set('fieldImages', {'fid': 'TextEdit', 'ori_name': 'TextEdit', 'kode_kec': 'TextEdit', 'kode_kd': 'TextEdit', 'kode_kk': 'TextEdit', 'kode_pro': 'TextEdit', 'tipe_kd': 'TextEdit', 'kecamata': 'TextEdit', 'kel_desa': 'TextEdit', 'kab_kota': 'TextEdit', 'provinsi': 'TextEdit', 'jenis_kd': 'TextEdit', 'nama': 'TextEdit', 'label': 'TextEdit', 'luas': 'TextEdit', });
lyr_desaKuripanKidul_14.set('fieldImages', {'fid': 'TextEdit', 'ori_name': 'TextEdit', 'kode_kec': 'TextEdit', 'kode_kd': 'TextEdit', 'kode_kk': 'TextEdit', 'kode_pro': 'TextEdit', 'tipe_kd': 'TextEdit', 'kecamata': 'TextEdit', 'kel_desa': 'TextEdit', 'kab_kota': 'TextEdit', 'provinsi': 'TextEdit', 'jenis_kd': 'TextEdit', 'nama': 'TextEdit', 'label': 'TextEdit', 'luas': 'TextEdit', });
lyr_batas_sawah_15.set('fieldImages', {'id': 'TextEdit', 'nama': 'TextEdit', 'kedalaman': 'TextEdit', 'panjang': 'TextEdit', 'lebar': 'TextEdit', });
lyr_DusunJatiSari_16.set('fieldImages', {'id': 'TextEdit', 'nama': 'TextEdit', 'jumlah rt': 'TextEdit', 'luas': 'TextEdit', });
lyr_DusunWungusanggar_17.set('fieldImages', {'id': 'TextEdit', 'nama': 'TextEdit', 'jumlah rt': 'TextEdit', 'luas': 'TextEdit', });
lyr_DusunKuripanLor_18.set('fieldImages', {'id': 'TextEdit', 'nama': 'TextEdit', 'jml rt': 'TextEdit', 'luas': 'TextEdit', });
lyr_DusunSumurGemuling_19.set('fieldImages', {'id': 'TextEdit', 'nama': 'TextEdit', 'jml rt': 'TextEdit', 'luas': 'TextEdit', });
lyr_DusunTetanggung_20.set('fieldImages', {'id': 'TextEdit', 'nama': 'TextEdit', 'jml rt': 'TextEdit', 'luas': 'TextEdit', });
lyr_batas_rw_21.set('fieldImages', {'id': 'TextEdit', 'nama': 'TextEdit', 'luas': 'TextEdit', });
lyr_batas_rt_22.set('fieldImages', {'id': 'TextEdit', 'nama': 'TextEdit', 'luas': 'TextEdit', });
lyr_poligonlapangan_23.set('fieldImages', {'id': '', 'nama': '', 'luas': '', });
lyr_poligonpendidikan_24.set('fieldImages', {'id': 'TextEdit', 'nama': 'TextEdit', 'luas': 'TextEdit', });
lyr_polygonBangunan_25.set('fieldImages', {'full_id': '', 'osm_id': '', 'osm_type': '', 'building': '', 'website': '', 'toilets_un': '', 'toilets_ac': '', 'toilets': '', 'shop': '', 'operator': '', 'brand_wiki': '', 'brand': '', 'religion': '', 'name': '', 'amenity': '', });
lyr_Sungaii_26.set('fieldImages', {'id': 'TextEdit', 'nama': 'TextEdit', 'kedalama': 'TextEdit', 'jarak': 'TextEdit', 'lebar': 'TextEdit', });
lyr_jalangang_27.set('fieldImages', {'id': 'TextEdit', 'jl gang': 'TextEdit', 'jarak': 'TextEdit', 'lebar': 'TextEdit', 'jenis': 'TextEdit', });
lyr_jalandesa_28.set('fieldImages', {'id': 'TextEdit', 'jalan': 'TextEdit', 'jarak': 'TextEdit', 'lebar': 'TextEdit', 'jenis': 'TextEdit', });
lyr_jalanraya_29.set('fieldImages', {'id': 'TextEdit', 'jalan desa': 'TextEdit', 'jarak jl': 'TextEdit', 'lebar jl': 'TextEdit', 'jenis jl': 'TextEdit', });
lyr_PointRumah_30.set('fieldImages', {'id': 'TextEdit', 'nama': 'TextEdit', 'alamat': 'TextEdit', });
lyr_PointTokodanJasa_31.set('fieldImages', {'id': 'TextEdit', 'nama': 'TextEdit', 'alamat': 'TextEdit', });
lyr_PointKuliner_32.set('fieldImages', {'id': 'TextEdit', 'nama': 'TextEdit', 'alamat': 'TextEdit', });
lyr_PointKolamRenang_33.set('fieldImages', {'id': 'TextEdit', 'nama': 'TextEdit', 'alamat': 'TextEdit', });
lyr_PointTPU_34.set('fieldImages', {'id': 'TextEdit', 'nama': 'TextEdit', 'alamat': 'TextEdit', });
lyr_PointLapangan_35.set('fieldImages', {'id': 'TextEdit', 'nama': 'TextEdit', 'alamat': 'TextEdit', });
lyr_PointKeagaman_36.set('fieldImages', {'id': 'TextEdit', 'nama': 'TextEdit', 'alamat': 'TextEdit', });
lyr_PointPasardanbelanja_37.set('fieldImages', {'id': 'TextEdit', 'nama': 'TextEdit', 'alamat': 'TextEdit', });
lyr_PointPendidikan_38.set('fieldImages', {'id': 'TextEdit', 'nama': 'TextEdit', 'alamat': 'TextEdit', });
lyr_PointKesehatan_39.set('fieldImages', {'id': 'TextEdit', 'nama': 'TextEdit', 'alamat': 'TextEdit', });
lyr_PointBalaiDesa_40.set('fieldImages', {'id': 'TextEdit', 'nama': 'TextEdit', 'alamat': 'TextEdit', });
lyr_desaKuripan_41.set('fieldImages', {'fid': 'TextEdit', 'ori_name': 'TextEdit', 'kode_kec': 'TextEdit', 'kode_kd': 'TextEdit', 'kode_kk': 'TextEdit', 'kode_pro': 'TextEdit', 'tipe_kd': 'TextEdit', 'kecamata': 'TextEdit', 'kel_desa': 'TextEdit', 'kab_kota': 'TextEdit', 'provinsi': 'TextEdit', 'jenis_kd': 'TextEdit', 'nama': 'TextEdit', 'label': 'TextEdit', 'luas': 'TextEdit', });
lyr_polygondesajangrana_42.set('fieldImages', {'FID': '', });
lyr_jalandesajangrana_43.set('fieldImages', {'FID': '', });
lyr_PointDesaJangrana_44.set('fieldImages', {'FID': 'TextEdit', });
lyr_desaJangrana_45.set('fieldImages', {'fid': 'TextEdit', 'ori_name': 'TextEdit', 'kode_kec': 'TextEdit', 'kode_kd': 'TextEdit', 'kode_kk': 'TextEdit', 'kode_pro': 'TextEdit', 'tipe_kd': 'TextEdit', 'kecamata': 'TextEdit', 'kel_desa': 'TextEdit', 'kab_kota': 'TextEdit', 'provinsi': 'TextEdit', 'jenis_kd': 'TextEdit', 'nama': 'TextEdit', 'label': 'TextEdit', 'luas': 'TextEdit', });
lyr_polygondesamenganti_46.set('fieldImages', {'FID': '', });
lyr_jalandesamenganti_47.set('fieldImages', {'FID': '', });
lyr_PointDesaMenganti_48.set('fieldImages', {'FID': 'TextEdit', });
lyr_desaMenganti_49.set('fieldImages', {'fid': 'TextEdit', 'ori_name': 'TextEdit', 'kode_kec': 'TextEdit', 'kode_kd': 'TextEdit', 'kode_kk': 'TextEdit', 'kode_pro': 'TextEdit', 'tipe_kd': 'TextEdit', 'kecamata': 'TextEdit', 'kel_desa': 'TextEdit', 'kab_kota': 'TextEdit', 'provinsi': 'TextEdit', 'jenis_kd': 'TextEdit', 'nama': 'TextEdit', 'label': 'TextEdit', 'luas': 'TextEdit', });
lyr_polygondesakesugihan_50.set('fieldImages', {'FID': '', });
lyr_jalandesakesugihan_51.set('fieldImages', {'FID': '', });
lyr_PointDesaKesugihan_52.set('fieldImages', {'FID': 'TextEdit', });
lyr_sungaiDesaKesugihan_53.set('fieldImages', {'full_id': 'TextEdit', 'osm_id': 'TextEdit', 'osm_type': 'TextEdit', 'waterway': 'TextEdit', 'tunnel': 'TextEdit', 'layer': 'TextEdit', 'source:name': 'TextEdit', 'name': 'TextEdit', 'designation': 'TextEdit', 'boat': 'TextEdit', });
lyr_desaKesugihan_54.set('fieldImages', {'fid': 'TextEdit', 'ori_name': 'TextEdit', 'kode_kec': 'TextEdit', 'kode_kd': 'TextEdit', 'kode_kk': 'TextEdit', 'kode_pro': 'TextEdit', 'tipe_kd': 'TextEdit', 'kecamata': 'TextEdit', 'kel_desa': 'TextEdit', 'kab_kota': 'TextEdit', 'provinsi': 'TextEdit', 'jenis_kd': 'TextEdit', 'nama': 'TextEdit', 'label': 'TextEdit', 'luas': 'TextEdit', });
lyr_batasWilayahKuripan_0.set('fieldLabels', {'fid': 'inline label - visible with data', 'ori_name': 'inline label - visible with data', 'kode_kec': 'inline label - visible with data', 'kode_kd': 'inline label - visible with data', 'kode_kk': 'inline label - visible with data', 'kode_pro': 'inline label - visible with data', 'tipe_kd': 'inline label - visible with data', 'kecamata': 'inline label - visible with data', 'kel_desa': 'inline label - visible with data', 'kab_kota': 'inline label - visible with data', 'provinsi': 'inline label - visible with data', 'jenis_kd': 'inline label - visible with data', 'nama': 'inline label - visible with data', 'label': 'inline label - visible with data', });
lyr_BatasKecamatanKesugihan_2.set('fieldLabels', {'fid': 'inline label - visible with data', 'ori_name': 'inline label - visible with data', 'kode_kec': 'inline label - visible with data', 'kode_kd': 'inline label - visible with data', 'kode_kk': 'inline label - visible with data', 'kode_pro': 'inline label - visible with data', 'tipe_kd': 'inline label - visible with data', 'kecamata': 'inline label - visible with data', 'kel_desa': 'inline label - visible with data', 'kab_kota': 'inline label - visible with data', 'provinsi': 'inline label - visible with data', 'jenis_kd': 'inline label - visible with data', 'nama': 'inline label - visible with data', 'label': 'inline label - visible with data', 'luas': 'inline label - visible with data', 'jumlah pen': 'inline label - visible with data', });
lyr_desaKarangkandri_3.set('fieldLabels', {'fid': 'inline label - visible with data', 'ori_name': 'inline label - visible with data', 'kode_kec': 'inline label - visible with data', 'kode_kd': 'inline label - visible with data', 'kode_kk': 'inline label - visible with data', 'kode_pro': 'inline label - visible with data', 'tipe_kd': 'inline label - visible with data', 'kecamata': 'inline label - visible with data', 'kel_desa': 'inline label - visible with data', 'kab_kota': 'inline label - visible with data', 'provinsi': 'inline label - visible with data', 'jenis_kd': 'inline label - visible with data', 'nama': 'inline label - visible with data', 'label': 'inline label - visible with data', 'luas': 'inline label - visible with data', 'jumlah pen': 'inline label - visible with data', });
lyr_desaBulupayung_4.set('fieldLabels', {'fid': 'inline label - visible with data', 'ori_name': 'inline label - visible with data', 'kode_kec': 'inline label - visible with data', 'kode_kd': 'inline label - visible with data', 'kode_kk': 'inline label - visible with data', 'kode_pro': 'inline label - visible with data', 'tipe_kd': 'inline label - visible with data', 'kecamata': 'inline label - visible with data', 'kel_desa': 'inline label - visible with data', 'kab_kota': 'inline label - visible with data', 'provinsi': 'inline label - visible with data', 'jenis_kd': 'inline label - visible with data', 'nama': 'inline label - visible with data', 'label': 'inline label - visible with data', 'luas': 'inline label - visible with data', });
lyr_desaKeleng_5.set('fieldLabels', {'fid': 'inline label - visible with data', 'ori_name': 'inline label - visible with data', 'kode_kec': 'inline label - visible with data', 'kode_kd': 'inline label - visible with data', 'kode_kk': 'inline label - visible with data', 'kode_pro': 'inline label - visible with data', 'tipe_kd': 'inline label - visible with data', 'kecamata': 'inline label - visible with data', 'kel_desa': 'inline label - visible with data', 'kab_kota': 'inline label - visible with data', 'provinsi': 'inline label - visible with data', 'jenis_kd': 'inline label - visible with data', 'nama': 'inline label - visible with data', 'label': 'inline label - visible with data', 'luas': 'inline label - visible with data', });
lyr_desaPlanjan_6.set('fieldLabels', {'fid': 'inline label - visible with data', 'ori_name': 'inline label - visible with data', 'kode_kec': 'inline label - visible with data', 'kode_kd': 'inline label - visible with data', 'kode_kk': 'inline label - visible with data', 'kode_pro': 'inline label - visible with data', 'tipe_kd': 'inline label - visible with data', 'kecamata': 'inline label - visible with data', 'kel_desa': 'inline label - visible with data', 'kab_kota': 'inline label - visible with data', 'provinsi': 'inline label - visible with data', 'jenis_kd': 'inline label - visible with data', 'nama': 'inline label - visible with data', 'label': 'inline label - visible with data', 'luas': 'inline label - visible with data', });
lyr_desaCiwuni_7.set('fieldLabels', {'fid': 'inline label - visible with data', 'ori_name': 'inline label - visible with data', 'kode_kec': 'inline label - visible with data', 'kode_kd': 'inline label - visible with data', 'kode_kk': 'inline label - visible with data', 'kode_pro': 'inline label - visible with data', 'tipe_kd': 'inline label - visible with data', 'kecamata': 'inline label - visible with data', 'kel_desa': 'inline label - visible with data', 'kab_kota': 'inline label - visible with data', 'provinsi': 'inline label - visible with data', 'jenis_kd': 'inline label - visible with data', 'nama': 'inline label - visible with data', 'label': 'inline label - visible with data', 'luas': 'inline label - visible with data', });
lyr_desaKarangjengkol_8.set('fieldLabels', {'fid': 'inline label - visible with data', 'ori_name': 'inline label - visible with data', 'kode_kec': 'inline label - visible with data', 'kode_kd': 'inline label - visible with data', 'kode_kk': 'inline label - visible with data', 'kode_pro': 'inline label - visible with data', 'tipe_kd': 'inline label - visible with data', 'kecamata': 'inline label - visible with data', 'kel_desa': 'inline label - visible with data', 'kab_kota': 'inline label - visible with data', 'provinsi': 'inline label - visible with data', 'jenis_kd': 'inline label - visible with data', 'nama': 'inline label - visible with data', 'label': 'inline label - visible with data', 'luas': 'inline label - visible with data', });
lyr_desaKalisabuk_9.set('fieldLabels', {'fid': 'inline label - visible with data', 'ori_name': 'inline label - visible with data', 'kode_kec': 'inline label - visible with data', 'kode_kd': 'inline label - visible with data', 'kode_kk': 'inline label - visible with data', 'kode_pro': 'inline label - visible with data', 'tipe_kd': 'inline label - visible with data', 'kecamata': 'inline label - visible with data', 'kel_desa': 'inline label - visible with data', 'kab_kota': 'inline label - visible with data', 'provinsi': 'inline label - visible with data', 'jenis_kd': 'inline label - visible with data', 'nama': 'inline label - visible with data', 'label': 'inline label - visible with data', 'luas': 'inline label - visible with data', });
lyr_desaKesugihanKidul_10.set('fieldLabels', {'fid': 'inline label - visible with data', 'ori_name': 'inline label - visible with data', 'kode_kec': 'inline label - visible with data', 'kode_kd': 'inline label - visible with data', 'kode_kk': 'inline label - visible with data', 'kode_pro': 'inline label - visible with data', 'tipe_kd': 'inline label - visible with data', 'kecamata': 'inline label - visible with data', 'kel_desa': 'inline label - visible with data', 'kab_kota': 'inline label - visible with data', 'provinsi': 'inline label - visible with data', 'jenis_kd': 'inline label - visible with data', 'nama': 'inline label - visible with data', 'label': 'inline label - visible with data', 'luas': 'inline label - visible with data', });
lyr_desaPersanggahan_11.set('fieldLabels', {'fid': 'inline label - visible with data', 'ori_name': 'inline label - visible with data', 'kode_kec': 'inline label - visible with data', 'kode_kd': 'inline label - visible with data', 'kode_kk': 'inline label - visible with data', 'kode_pro': 'inline label - visible with data', 'tipe_kd': 'inline label - visible with data', 'kecamata': 'inline label - visible with data', 'kel_desa': 'inline label - visible with data', 'kab_kota': 'inline label - visible with data', 'provinsi': 'inline label - visible with data', 'jenis_kd': 'inline label - visible with data', 'nama': 'inline label - visible with data', 'label': 'inline label - visible with data', 'luas': 'inline label - visible with data', });
lyr_desaSlarang_12.set('fieldLabels', {'fid': 'inline label - visible with data', 'ori_name': 'inline label - visible with data', 'kode_kec': 'inline label - visible with data', 'kode_kd': 'inline label - visible with data', 'kode_kk': 'inline label - visible with data', 'kode_pro': 'inline label - visible with data', 'tipe_kd': 'inline label - visible with data', 'kecamata': 'inline label - visible with data', 'kel_desa': 'inline label - visible with data', 'kab_kota': 'inline label - visible with data', 'provinsi': 'inline label - visible with data', 'jenis_kd': 'inline label - visible with data', 'nama': 'inline label - visible with data', 'label': 'inline label - visible with data', 'luas': 'inline label - visible with data', });
lyr_desaDondong_13.set('fieldLabels', {'fid': 'inline label - visible with data', 'ori_name': 'inline label - visible with data', 'kode_kec': 'inline label - visible with data', 'kode_kd': 'inline label - visible with data', 'kode_kk': 'inline label - visible with data', 'kode_pro': 'inline label - visible with data', 'tipe_kd': 'inline label - visible with data', 'kecamata': 'inline label - visible with data', 'kel_desa': 'inline label - visible with data', 'kab_kota': 'inline label - visible with data', 'provinsi': 'inline label - visible with data', 'jenis_kd': 'inline label - visible with data', 'nama': 'inline label - visible with data', 'label': 'inline label - visible with data', 'luas': 'inline label - visible with data', });
lyr_desaKuripanKidul_14.set('fieldLabels', {'fid': 'inline label - visible with data', 'ori_name': 'inline label - visible with data', 'kode_kec': 'inline label - visible with data', 'kode_kd': 'inline label - visible with data', 'kode_kk': 'inline label - visible with data', 'kode_pro': 'inline label - visible with data', 'tipe_kd': 'inline label - visible with data', 'kecamata': 'inline label - visible with data', 'kel_desa': 'inline label - visible with data', 'kab_kota': 'inline label - visible with data', 'provinsi': 'inline label - visible with data', 'jenis_kd': 'inline label - visible with data', 'nama': 'inline label - visible with data', 'label': 'inline label - visible with data', 'luas': 'inline label - visible with data', });
lyr_batas_sawah_15.set('fieldLabels', {'id': 'inline label - visible with data', 'nama': 'inline label - visible with data', 'kedalaman': 'inline label - visible with data', 'panjang': 'inline label - visible with data', 'lebar': 'inline label - visible with data', });
lyr_DusunJatiSari_16.set('fieldLabels', {'id': 'inline label - visible with data', 'nama': 'inline label - visible with data', 'jumlah rt': 'inline label - visible with data', 'luas': 'inline label - visible with data', });
lyr_DusunWungusanggar_17.set('fieldLabels', {'id': 'inline label - visible with data', 'nama': 'inline label - visible with data', 'jumlah rt': 'inline label - visible with data', 'luas': 'inline label - visible with data', });
lyr_DusunKuripanLor_18.set('fieldLabels', {'id': 'inline label - visible with data', 'nama': 'inline label - visible with data', 'jml rt': 'inline label - visible with data', 'luas': 'inline label - visible with data', });
lyr_DusunSumurGemuling_19.set('fieldLabels', {'id': 'inline label - visible with data', 'nama': 'inline label - visible with data', 'jml rt': 'inline label - visible with data', 'luas': 'inline label - visible with data', });
lyr_DusunTetanggung_20.set('fieldLabels', {'id': 'inline label - visible with data', 'nama': 'inline label - visible with data', 'jml rt': 'inline label - visible with data', 'luas': 'inline label - visible with data', });
lyr_batas_rw_21.set('fieldLabels', {'id': 'inline label - visible with data', 'nama': 'inline label - visible with data', 'luas': 'inline label - visible with data', });
lyr_batas_rt_22.set('fieldLabels', {'id': 'inline label - visible with data', 'nama': 'inline label - visible with data', 'luas': 'inline label - visible with data', });
lyr_poligonlapangan_23.set('fieldLabels', {'id': 'inline label - visible with data', 'nama': 'inline label - visible with data', 'luas': 'inline label - visible with data', });
lyr_poligonpendidikan_24.set('fieldLabels', {'id': 'inline label - visible with data', 'nama': 'inline label - visible with data', 'luas': 'inline label - visible with data', });
lyr_polygonBangunan_25.set('fieldLabels', {'full_id': 'inline label - visible with data', 'osm_id': 'inline label - visible with data', 'osm_type': 'inline label - visible with data', 'building': 'inline label - visible with data', 'website': 'inline label - visible with data', 'toilets_un': 'inline label - visible with data', 'toilets_ac': 'inline label - visible with data', 'toilets': 'inline label - visible with data', 'shop': 'inline label - visible with data', 'operator': 'inline label - visible with data', 'brand_wiki': 'inline label - visible with data', 'brand': 'inline label - visible with data', 'religion': 'inline label - visible with data', 'name': 'inline label - visible with data', 'amenity': 'inline label - visible with data', });
lyr_Sungaii_26.set('fieldLabels', {'id': 'inline label - visible with data', 'nama': 'inline label - visible with data', 'kedalama': 'inline label - visible with data', 'jarak': 'inline label - visible with data', 'lebar': 'inline label - visible with data', });
lyr_jalangang_27.set('fieldLabels', {'id': 'inline label - visible with data', 'jl gang': 'inline label - visible with data', 'jarak': 'inline label - visible with data', 'lebar': 'inline label - visible with data', 'jenis': 'inline label - visible with data', });
lyr_jalandesa_28.set('fieldLabels', {'id': 'inline label - visible with data', 'jalan': 'inline label - visible with data', 'jarak': 'inline label - visible with data', 'lebar': 'inline label - visible with data', 'jenis': 'inline label - visible with data', });
lyr_jalanraya_29.set('fieldLabels', {'id': 'inline label - visible with data', 'jalan desa': 'inline label - visible with data', 'jarak jl': 'inline label - visible with data', 'lebar jl': 'inline label - visible with data', 'jenis jl': 'inline label - visible with data', });
lyr_PointRumah_30.set('fieldLabels', {'id': 'inline label - visible with data', 'nama': 'inline label - visible with data', 'alamat': 'inline label - visible with data', });
lyr_PointTokodanJasa_31.set('fieldLabels', {'id': 'inline label - visible with data', 'nama': 'inline label - visible with data', 'alamat': 'inline label - visible with data', });
lyr_PointKuliner_32.set('fieldLabels', {'id': 'inline label - visible with data', 'nama': 'inline label - visible with data', 'alamat': 'inline label - visible with data', });
lyr_PointKolamRenang_33.set('fieldLabels', {'id': 'inline label - visible with data', 'nama': 'inline label - visible with data', 'alamat': 'inline label - visible with data', });
lyr_PointTPU_34.set('fieldLabels', {'id': 'inline label - visible with data', 'nama': 'inline label - visible with data', 'alamat': 'inline label - visible with data', });
lyr_PointLapangan_35.set('fieldLabels', {'id': 'inline label - visible with data', 'nama': 'inline label - visible with data', 'alamat': 'inline label - visible with data', });
lyr_PointKeagaman_36.set('fieldLabels', {'id': 'inline label - visible with data', 'nama': 'inline label - visible with data', 'alamat': 'inline label - visible with data', });
lyr_PointPasardanbelanja_37.set('fieldLabels', {'id': 'inline label - visible with data', 'nama': 'inline label - visible with data', 'alamat': 'inline label - visible with data', });
lyr_PointPendidikan_38.set('fieldLabels', {'id': 'inline label - visible with data', 'nama': 'inline label - visible with data', 'alamat': 'inline label - visible with data', });
lyr_PointKesehatan_39.set('fieldLabels', {'id': 'inline label - visible with data', 'nama': 'inline label - visible with data', 'alamat': 'inline label - visible with data', });
lyr_PointBalaiDesa_40.set('fieldLabels', {'id': 'inline label - visible with data', 'nama': 'inline label - visible with data', 'alamat': 'inline label - visible with data', });
lyr_desaKuripan_41.set('fieldLabels', {'fid': 'inline label - visible with data', 'ori_name': 'inline label - visible with data', 'kode_kec': 'inline label - visible with data', 'kode_kd': 'inline label - visible with data', 'kode_kk': 'inline label - visible with data', 'kode_pro': 'inline label - visible with data', 'tipe_kd': 'inline label - visible with data', 'kecamata': 'inline label - visible with data', 'kel_desa': 'inline label - visible with data', 'kab_kota': 'inline label - visible with data', 'provinsi': 'inline label - visible with data', 'jenis_kd': 'inline label - visible with data', 'nama': 'inline label - visible with data', 'label': 'inline label - visible with data', 'luas': 'inline label - visible with data', });
lyr_polygondesajangrana_42.set('fieldLabels', {'FID': 'inline label - visible with data', });
lyr_jalandesajangrana_43.set('fieldLabels', {'FID': 'inline label - visible with data', });
lyr_PointDesaJangrana_44.set('fieldLabels', {'FID': 'inline label - visible with data', });
lyr_desaJangrana_45.set('fieldLabels', {'fid': 'inline label - visible with data', 'ori_name': 'inline label - visible with data', 'kode_kec': 'inline label - visible with data', 'kode_kd': 'inline label - visible with data', 'kode_kk': 'inline label - visible with data', 'kode_pro': 'inline label - visible with data', 'tipe_kd': 'inline label - visible with data', 'kecamata': 'inline label - visible with data', 'kel_desa': 'inline label - visible with data', 'kab_kota': 'inline label - visible with data', 'provinsi': 'inline label - visible with data', 'jenis_kd': 'inline label - visible with data', 'nama': 'inline label - visible with data', 'label': 'inline label - visible with data', 'luas': 'inline label - visible with data', });
lyr_polygondesamenganti_46.set('fieldLabels', {'FID': 'inline label - visible with data', });
lyr_jalandesamenganti_47.set('fieldLabels', {'FID': 'inline label - visible with data', });
lyr_PointDesaMenganti_48.set('fieldLabels', {'FID': 'inline label - visible with data', });
lyr_desaMenganti_49.set('fieldLabels', {'fid': 'inline label - visible with data', 'ori_name': 'inline label - visible with data', 'kode_kec': 'inline label - visible with data', 'kode_kd': 'inline label - visible with data', 'kode_kk': 'inline label - visible with data', 'kode_pro': 'inline label - visible with data', 'tipe_kd': 'inline label - visible with data', 'kecamata': 'inline label - visible with data', 'kel_desa': 'inline label - visible with data', 'kab_kota': 'inline label - visible with data', 'provinsi': 'inline label - visible with data', 'jenis_kd': 'inline label - visible with data', 'nama': 'inline label - visible with data', 'label': 'inline label - visible with data', 'luas': 'inline label - visible with data', });
lyr_polygondesakesugihan_50.set('fieldLabels', {'FID': 'inline label - visible with data', });
lyr_jalandesakesugihan_51.set('fieldLabels', {'FID': 'inline label - visible with data', });
lyr_PointDesaKesugihan_52.set('fieldLabels', {'FID': 'inline label - visible with data', });
lyr_sungaiDesaKesugihan_53.set('fieldLabels', {'full_id': 'inline label - visible with data', 'osm_id': 'inline label - visible with data', 'osm_type': 'inline label - visible with data', 'waterway': 'inline label - visible with data', 'tunnel': 'inline label - visible with data', 'layer': 'inline label - visible with data', 'source:name': 'inline label - visible with data', 'name': 'inline label - visible with data', 'designation': 'inline label - visible with data', 'boat': 'inline label - visible with data', });
lyr_desaKesugihan_54.set('fieldLabels', {'fid': 'inline label - visible with data', 'ori_name': 'inline label - visible with data', 'kode_kec': 'inline label - visible with data', 'kode_kd': 'inline label - visible with data', 'kode_kk': 'inline label - visible with data', 'kode_pro': 'inline label - visible with data', 'tipe_kd': 'inline label - visible with data', 'kecamata': 'inline label - visible with data', 'kel_desa': 'inline label - visible with data', 'kab_kota': 'inline label - visible with data', 'provinsi': 'inline label - visible with data', 'jenis_kd': 'inline label - visible with data', 'nama': 'inline label - visible with data', 'label': 'inline label - visible with data', 'luas': 'inline label - visible with data', });
lyr_desaKesugihan_54.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});