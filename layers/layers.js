var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_BATAS_ADMINISTRASI_KABUPATEN_1 = new ol.format.GeoJSON();
var features_BATAS_ADMINISTRASI_KABUPATEN_1 = format_BATAS_ADMINISTRASI_KABUPATEN_1.readFeatures(json_BATAS_ADMINISTRASI_KABUPATEN_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BATAS_ADMINISTRASI_KABUPATEN_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BATAS_ADMINISTRASI_KABUPATEN_1.addFeatures(features_BATAS_ADMINISTRASI_KABUPATEN_1);
var lyr_BATAS_ADMINISTRASI_KABUPATEN_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BATAS_ADMINISTRASI_KABUPATEN_1, 
                style: style_BATAS_ADMINISTRASI_KABUPATEN_1,
                popuplayertitle: 'BATAS_ADMINISTRASI_KABUPATEN',
                interactive: false,
                title: '<img src="styles/legend/BATAS_ADMINISTRASI_KABUPATEN_1.png" /> BATAS_ADMINISTRASI_KABUPATEN'
            });
var format_BATAS_ADMINISTRASI_DESA_2 = new ol.format.GeoJSON();
var features_BATAS_ADMINISTRASI_DESA_2 = format_BATAS_ADMINISTRASI_DESA_2.readFeatures(json_BATAS_ADMINISTRASI_DESA_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BATAS_ADMINISTRASI_DESA_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BATAS_ADMINISTRASI_DESA_2.addFeatures(features_BATAS_ADMINISTRASI_DESA_2);
var lyr_BATAS_ADMINISTRASI_DESA_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BATAS_ADMINISTRASI_DESA_2, 
                style: style_BATAS_ADMINISTRASI_DESA_2,
                popuplayertitle: 'BATAS_ADMINISTRASI_DESA',
                interactive: false,
                title: '<img src="styles/legend/BATAS_ADMINISTRASI_DESA_2.png" /> BATAS_ADMINISTRASI_DESA'
            });
var format_Lokasi_3 = new ol.format.GeoJSON();
var features_Lokasi_3 = format_Lokasi_3.readFeatures(json_Lokasi_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Lokasi_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Lokasi_3.addFeatures(features_Lokasi_3);
var lyr_Lokasi_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Lokasi_3, 
                style: style_Lokasi_3,
                popuplayertitle: 'Lokasi',
                interactive: true,
                title: '<img src="styles/legend/Lokasi_3.png" /> Lokasi'
            });

lyr_GoogleSatellite_0.setVisible(true);lyr_BATAS_ADMINISTRASI_KABUPATEN_1.setVisible(true);lyr_BATAS_ADMINISTRASI_DESA_2.setVisible(true);lyr_Lokasi_3.setVisible(true);
var layersList = [lyr_GoogleSatellite_0,lyr_BATAS_ADMINISTRASI_KABUPATEN_1,lyr_BATAS_ADMINISTRASI_DESA_2,lyr_Lokasi_3];
lyr_BATAS_ADMINISTRASI_KABUPATEN_1.set('fieldAliases', {'NAMOBJ': 'NAMOBJ', 'FCODE': 'FCODE', 'REMARK': 'REMARK', 'METADATA': 'METADATA', 'SRS_ID': 'SRS_ID', 'KDBBPS': 'KDBBPS', 'KDCBPS': 'KDCBPS', 'KDCPUM': 'KDCPUM', 'KDEBPS': 'KDEBPS', 'KDEPUM': 'KDEPUM', 'KDPBPS': 'KDPBPS', 'KDPKAB': 'KDPKAB', 'KDPPUM': 'KDPPUM', 'LUASWH': 'LUASWH', 'TIPADM': 'TIPADM', 'WADMKC': 'WADMKC', 'WADMKD': 'WADMKD', 'WADMKK': 'WADMKK', 'WADMPR': 'WADMPR', 'WIADKC': 'WIADKC', 'WIADKK': 'WIADKK', 'WIADPR': 'WIADPR', 'WIADKD': 'WIADKD', 'SHAPE_Leng': 'SHAPE_Leng', 'SHAPE_Area': 'SHAPE_Area', });
lyr_BATAS_ADMINISTRASI_DESA_2.set('fieldAliases', {'NAMOBJ': 'NAMOBJ', 'FCODE': 'FCODE', 'REMARK': 'REMARK', 'METADATA': 'METADATA', 'SRS_ID': 'SRS_ID', 'KDBBPS': 'KDBBPS', 'KDCBPS': 'KDCBPS', 'KDCPUM': 'KDCPUM', 'KDEBPS': 'KDEBPS', 'KDEPUM': 'KDEPUM', 'KDPBPS': 'KDPBPS', 'KDPKAB': 'KDPKAB', 'KDPPUM': 'KDPPUM', 'LUASWH': 'LUASWH', 'TIPADM': 'TIPADM', 'WADMKC': 'WADMKC', 'WADMKD': 'WADMKD', 'WADMKK': 'WADMKK', 'WADMPR': 'WADMPR', 'WIADKC': 'WIADKC', 'WIADKK': 'WIADKK', 'WIADPR': 'WIADPR', 'WIADKD': 'WIADKD', 'UUPP': 'UUPP', 'luas': 'luas', 'SHAPE_Leng': 'SHAPE_Leng', 'SHAPE_Area': 'SHAPE_Area', });
lyr_Lokasi_3.set('fieldAliases', {'DESA/KELURAHAN': 'DESA/KELURAHAN', 'RW': 'RW', 'RT': 'RT', 'TAHUN KIB': 'TAHUN KIB', 'LAT': 'LAT', 'LONG': 'LONG', });
lyr_BATAS_ADMINISTRASI_KABUPATEN_1.set('fieldImages', {'NAMOBJ': 'TextEdit', 'FCODE': 'TextEdit', 'REMARK': 'TextEdit', 'METADATA': 'TextEdit', 'SRS_ID': 'TextEdit', 'KDBBPS': 'TextEdit', 'KDCBPS': 'TextEdit', 'KDCPUM': 'TextEdit', 'KDEBPS': 'TextEdit', 'KDEPUM': 'TextEdit', 'KDPBPS': 'TextEdit', 'KDPKAB': 'TextEdit', 'KDPPUM': 'TextEdit', 'LUASWH': 'TextEdit', 'TIPADM': 'Range', 'WADMKC': 'TextEdit', 'WADMKD': 'TextEdit', 'WADMKK': 'TextEdit', 'WADMPR': 'TextEdit', 'WIADKC': 'TextEdit', 'WIADKK': 'TextEdit', 'WIADPR': 'TextEdit', 'WIADKD': 'Range', 'SHAPE_Leng': 'TextEdit', 'SHAPE_Area': 'TextEdit', });
lyr_BATAS_ADMINISTRASI_DESA_2.set('fieldImages', {'NAMOBJ': 'TextEdit', 'FCODE': 'TextEdit', 'REMARK': 'TextEdit', 'METADATA': 'TextEdit', 'SRS_ID': 'TextEdit', 'KDBBPS': 'TextEdit', 'KDCBPS': 'TextEdit', 'KDCPUM': 'TextEdit', 'KDEBPS': 'TextEdit', 'KDEPUM': 'TextEdit', 'KDPBPS': 'TextEdit', 'KDPKAB': 'TextEdit', 'KDPPUM': 'TextEdit', 'LUASWH': 'TextEdit', 'TIPADM': 'Range', 'WADMKC': 'TextEdit', 'WADMKD': 'TextEdit', 'WADMKK': 'TextEdit', 'WADMPR': 'TextEdit', 'WIADKC': 'TextEdit', 'WIADKK': 'TextEdit', 'WIADPR': 'TextEdit', 'WIADKD': 'TextEdit', 'UUPP': 'TextEdit', 'luas': 'TextEdit', 'SHAPE_Leng': 'TextEdit', 'SHAPE_Area': 'TextEdit', });
lyr_Lokasi_3.set('fieldImages', {'DESA/KELURAHAN': 'TextEdit', 'RW': 'Range', 'RT': 'Range', 'TAHUN KIB': 'TextEdit', 'LAT': 'TextEdit', 'LONG': 'TextEdit', });
lyr_BATAS_ADMINISTRASI_KABUPATEN_1.set('fieldLabels', {'NAMOBJ': 'header label - always visible', 'FCODE': 'no label', 'REMARK': 'no label', 'METADATA': 'no label', 'SRS_ID': 'no label', 'KDBBPS': 'no label', 'KDCBPS': 'no label', 'KDCPUM': 'no label', 'KDEBPS': 'no label', 'KDEPUM': 'no label', 'KDPBPS': 'no label', 'KDPKAB': 'no label', 'KDPPUM': 'no label', 'LUASWH': 'no label', 'TIPADM': 'no label', 'WADMKC': 'no label', 'WADMKD': 'no label', 'WADMKK': 'no label', 'WADMPR': 'no label', 'WIADKC': 'no label', 'WIADKK': 'no label', 'WIADPR': 'no label', 'WIADKD': 'no label', 'SHAPE_Leng': 'no label', 'SHAPE_Area': 'no label', });
lyr_BATAS_ADMINISTRASI_DESA_2.set('fieldLabels', {'NAMOBJ': 'no label', 'FCODE': 'no label', 'REMARK': 'no label', 'METADATA': 'no label', 'SRS_ID': 'no label', 'KDBBPS': 'no label', 'KDCBPS': 'no label', 'KDCPUM': 'no label', 'KDEBPS': 'no label', 'KDEPUM': 'no label', 'KDPBPS': 'no label', 'KDPKAB': 'no label', 'KDPPUM': 'no label', 'LUASWH': 'no label', 'TIPADM': 'no label', 'WADMKC': 'no label', 'WADMKD': 'no label', 'WADMKK': 'no label', 'WADMPR': 'no label', 'WIADKC': 'no label', 'WIADKK': 'no label', 'WIADPR': 'no label', 'WIADKD': 'no label', 'UUPP': 'no label', 'luas': 'no label', 'SHAPE_Leng': 'no label', 'SHAPE_Area': 'no label', });
lyr_Lokasi_3.set('fieldLabels', {'DESA/KELURAHAN': 'header label - visible with data', 'RW': 'inline label - visible with data', 'RT': 'inline label - visible with data', 'TAHUN KIB': 'inline label - visible with data', 'LAT': 'hidden field', 'LONG': 'hidden field', });
lyr_Lokasi_3.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});