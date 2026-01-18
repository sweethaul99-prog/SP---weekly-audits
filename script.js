function exportPDF(){
 const el=document.getElementById('app');
 html2pdf().from(el).set({
  margin:10,
  filename:'Starbake_Weekly_Audit_'+new Date().toISOString()+'.pdf',
  html2canvas:{scale:2},
  jsPDF:{orientation:'portrait'}
 }).save();
}

function emailPDF(){
 const el=document.getElementById('app');
 html2pdf().from(el).outputPdf('blob').then(function(pdfBlob){
  const file=new File([pdfBlob],'Starbake_Weekly_Audit.pdf',{type:'application/pdf'});
  const mailto='mailto:Amar.hussain@sugarvalley.co.uk'
   +'?subject='+encodeURIComponent('Starbake Weekly Audit')
   +'&body='+encodeURIComponent('Please find the attached weekly audit report.');
  window.location.href=mailto;
 });
}
