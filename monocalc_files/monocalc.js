var button_id, line_id, button_type;
var $this;
var total, total1, total2;

// ID:[土地の名前,土地価格,建築費,土地評価額(計算用),建物評価額(計算用)]
var data = {
	'dp1':['地中海通り',60,50,0,0],
	'dp2':['バルティック通り',60,50,0,0],
	'lb1':['オリエンタル通り',100,50,0,0],
	'lb2':['バーモント通り',100,50,0,0],
	'lb3':['コネチカット通り',120,50,0,0],
	'lp1':['セントチャールズプレース',140,100,0,0],
	'lp2':['ステーツ通り',140,100,0,0],
	'lp3':['バージニア通り',160,100,0,0],
	'o1':['セントジェームスプレース',180,100,0,0],
	'o2':['テネシー通り',180,100,0,0],
	'o3':['ニューヨーク通り',200,100,0,0],
	'r1':['ケンタッキー通り',220,150,0,0],
	'r2':['インディアナ通り',220,150,0,0],
	'r3':['イリノイ通り',240,150,0,0],
	'y1':['アトランティック通り',260,150,0,0],
	'y2':['ベントノール通り',260,150,0,0],
	'y3':['マービンガーデン',280,150,0,0],
	'g1':['パシフィック通り',300,200,0,0],
	'g2':['ノースキャロライナ通り',300,200,0,0],
	'g3':['ペンシルバニア通り',320,200,0,0],
	'db1':['パークプレース',350,200,0,0],
	'db2':['ボードウォーク',400,200,0,0],
	't1':['リーディング鉄道',200,0,0,0],
	't2':['ペンシルバニア鉄道',200,0,0,0],
	't3':['Ｂ＆Ｏ鉄道',200,0,0,0],
	't4':['ショートライン鉄道',200,0,0,0],
	'e1':['電力会社',150,0,0,0],
	'e2':['水道会社',150,0,0,0]
}
var reg_comma = /\B\d{3}$/;
$(function(){

	// クリック時
	$(".buttonset a").click(function(){
		$this = $(this);
		button_id = $this.attr('id');
		line_id = button_id.slice(0,-1);
		button_click();
		return false;
	});
	// 現金変更
	$("#money_submit").click(function(){
		calc();
	});
	// リセットボタン
	$("#btn_reset").click(function(){
		$(".buttonset a").removeClass('active');
		$("tr").removeClass('active');
		$(".price").html("");
		$("#money").val(0);
		$("#total").html("");
		$("#rand").html("");
		$("#build").html("");
		for (var id in data) {
			data[id][3] = 0;
			data[id][4] = 0;
		}
		
	});
	// 土地クリック＝所有クリックと同等
	$("th").click(function(){
		if ($(this).parent().attr('class') == 'tit') return false;
		line_id = $(this).parent().attr('id');
		button_id = line_id + 'b';
		$this = $("#" + button_id);
		button_click();
		return false;
	});

});
// クリック時イベント（グローバル変数で処理）
function button_click() {
	// ONのときはOFFに
	if ($this.attr('class') == 'active') {
		$("#"+line_id).removeClass('active');
		$("a", $this.parent()).removeClass('active');
		$(".price", $("#"+line_id)).html("");
		data[line_id][3] = data[line_id][4] = 0;
	}
	// OFFのときはONに
	else {
		$("#"+line_id).addClass('active');
		$("a", $this.parent()).removeClass('active');
		$(".price", $("#"+line_id)).html(comma(price()));
		$this.addClass('active');
	}
	calc();
}
// 数字をカンマつき文字列にして返す。6ケタまで専用の簡易版。
function comma(num) {
	return '$' + num.toString().replace(reg_comma, ",$&");
}
// 土地・建物評価額を返す。グローバル変数で簡略化。
function price() {
	button_type = button_id.slice(-1);
	switch(button_type) {
		 case 'm': 
		 	data[line_id][3] = data[line_id][1]/2;
		 	data[line_id][4] = 0;
		 	return data[line_id][1]/2;
		 case 'b':
		 	data[line_id][3] = data[line_id][1];
		 	data[line_id][4] = 0;
		 	return data[line_id][1];
		 case '1':
		 	data[line_id][3] = data[line_id][1];
		 	data[line_id][4] = data[line_id][2];
		 	return data[line_id][1]+data[line_id][2];
		 case '2':
		 	data[line_id][3] = data[line_id][1];
		 	data[line_id][4] = data[line_id][2]*2;
		 	return data[line_id][1]+data[line_id][2]*2;
		 case '3':
		 	data[line_id][3] = data[line_id][1];
		 	data[line_id][4] = data[line_id][2]*3;
		 	return data[line_id][1]+data[line_id][2]*3;
		 case '4':
		 	data[line_id][3] = data[line_id][1];
		 	data[line_id][4] = data[line_id][2]*4;
		 	return data[line_id][1]+data[line_id][2]*4;
		 case '5':
		 	data[line_id][3] = data[line_id][1];
		 	data[line_id][4] = data[line_id][2]*5;
		 	return data[line_id][1]+data[line_id][2]*5;
		 default:
		 	return "";
	}
}
// 合計額表示
function calc() {
	total1 = total2 = total = 0;
	for (var id in data) {
		total1 += data[id][3];
		total2 += data[id][4];
		total += data[id][3] + data[id][4];
	}
	total += Number($("#money input").val());
	$("#total").html(comma(total));
	$("#rand").html(comma(total1));
	$("#build").html(comma(total2));
}
