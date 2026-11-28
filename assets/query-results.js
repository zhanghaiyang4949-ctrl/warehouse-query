(function(root){
 'use strict';let groups=root.WarehouseTailCollisions.build([]);
 root.card=function(x){
  const photos=(x.photos||[]).map(p=>'<button type="button" data-query-view="'+esc(p.id)+'" aria-label="'+esc(p.note||'查看照片')+'"><img data-query-photo="'+esc(p.id)+'" alt="照片" loading="lazy"></button>').join('');
  const historical=x.status==='已出库'||x.status==='已撤销出库'||x._historyW107||x.status==='outbound'||x.status==='out'||!!x.outTime||!!x.outboundTime;const historyInfo='<div><b>状态：</b>'+esc(x.status||(historical?'历史记录（状态未记录）':'在库'))+'</div>'+(historical?'<div>出库时间：'+esc(x.outTime||x.outboundTime||'未记录')+'</div><div>操作人：'+esc(x.operatorName||'未记录')+'</div><div>备注：'+esc(x.notes||x.outboundNote||x.note||'未记录')+'</div>':'');
  const info=root.WarehouseTailCollisions.info(groups,x),badge=info?'<span class="tail-collision-badge">同托盘尾号 '+esc(info.tail)+' 重复 · '+info.count+' 件，请核对完整单号</span>':'';
  const selectable=root.WarehouseQuerySelection?.enabled()&&root.WarehouseOutboundCore.isStock(x),chosen=selectable&&root.WarehouseQuerySelection.isSelected(x.id);
  return '<div '+(selectable?'data-query-select="'+esc(x.id)+'" role="button" tabindex="0" aria-pressed="'+chosen+'" ':'')+'class="result query-result '+(chosen?'is-selected ':'')+(info?'tail-collision tail-collision-'+info.color:'')+'"><div class="query-result-info"><div><b>快递：</b>'+esc(root.WarehouseTrackingDisplay.format(x.express)||'-')+(selectable?'<span class="selection-label">'+(chosen?'已选':'点选')+'</span>':'')+'</div>'+badge+historyInfo+(x.inboundNote?'<div class="query-inbound-note">入库备注：'+esc(x.inboundNote)+'</div>':'')+'<div><b>客户：</b>'+esc(x.customer||'-')+'</div><div><b>日期：</b>'+esc(x.date||'-')+'</div>'+(photos?'<div class="query-result-photos">'+photos+'</div><small class="query-photo-count">共 '+x.photos.length+' 张 · 左右滑动缩略图，点击放大</small>':'')+'</div><div class="query-result-pallet">'+esc(x.pallet||'-')+'</div></div>';
 };
 const originalRender=root.renderCurrent;
 root.renderCurrent=function(){groups=root.WarehouseTailCollisions.build(payload?.items||[]);originalRender();root.WarehouseQuery?.observePhotos();root.WarehouseQuerySelection?.sync();};
})(window);
