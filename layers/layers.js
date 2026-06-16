var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });

        var lyr_GoogleSatellite_1 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_apia2026sc_2 = new ol.format.GeoJSON();
var features_apia2026sc_2 = format_apia2026sc_2.readFeatures(json_apia2026sc_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_apia2026sc_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_apia2026sc_2.addFeatures(features_apia2026sc_2);
var lyr_apia2026sc_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_apia2026sc_2, 
                style: style_apia2026sc_2,
                popuplayertitle: 'apia2026sc',
                interactive: true,
    title: 'apia2026sc<br />\
    <img src="styles/legend/apia2026sc_2_0.png" /> FLOAREA SOARELUI<br />\
    <img src="styles/legend/apia2026sc_2_1.png" /> GRÂU COMUN de toamnă<br />\
    <img src="styles/legend/apia2026sc_2_2.png" /> ORZ de toamnă<br />\
    <img src="styles/legend/apia2026sc_2_3.png" /> OVĂZ de primăvară<br />\
    <img src="styles/legend/apia2026sc_2_4.png" /> PORUMB<br />\
    <img src="styles/legend/apia2026sc_2_5.png" /> RAPIŢĂ de toamnă<br />\
    <img src="styles/legend/apia2026sc_2_6.png" /> TEREN NECULTIVAT<br />\
    <img src="styles/legend/apia2026sc_2_7.png" /> <br />' });

lyr_OpenStreetMap_0.setVisible(false);lyr_GoogleSatellite_1.setVisible(true);lyr_apia2026sc_2.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_GoogleSatellite_1,lyr_apia2026sc_2];
lyr_apia2026sc_2.set('fieldAliases', {'farm_id': 'farm_id', 'year': 'year', 'judet': 'Parcela_NI', 'siruta': 'siruta', 'commune': 'Comuna', 'bloc_nr': 'BF', 'parcel_nr': 'Parcela_APIA', 'crop_nr': 'crop_nr', 'cat_use': 'cat_use', 'crop_code': 'Cod_cultura', 'crop_name': 'Nume_cultura', 'area_dec': 'Suprafata', 'agro_env': 'agro_env', 'comment': 'comment', 'inserted': 'inserted', 'updated': 'updated', 'status': 'status', 'full_bloc': 'full_bloc', });
lyr_apia2026sc_2.set('fieldImages', {'farm_id': 'TextEdit', 'year': 'TextEdit', 'judet': 'TextEdit', 'siruta': 'Range', 'commune': 'TextEdit', 'bloc_nr': 'Range', 'parcel_nr': 'Range', 'crop_nr': 'TextEdit', 'cat_use': 'TextEdit', 'crop_code': 'Range', 'crop_name': 'TextEdit', 'area_dec': 'TextEdit', 'agro_env': 'TextEdit', 'comment': 'TextEdit', 'inserted': 'DateTime', 'updated': 'DateTime', 'status': 'TextEdit', 'full_bloc': 'Range', });
lyr_apia2026sc_2.set('fieldLabels', {'farm_id': 'hidden field', 'year': 'hidden field', 'judet': 'inline label - always visible', 'siruta': 'hidden field', 'commune': 'no label', 'bloc_nr': 'no label', 'parcel_nr': 'inline label - always visible', 'crop_nr': 'hidden field', 'cat_use': 'hidden field', 'crop_code': 'no label', 'crop_name': 'no label', 'area_dec': 'no label', 'agro_env': 'hidden field', 'comment': 'hidden field', 'inserted': 'hidden field', 'updated': 'hidden field', 'status': 'hidden field', 'full_bloc': 'hidden field', });
lyr_apia2026sc_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});