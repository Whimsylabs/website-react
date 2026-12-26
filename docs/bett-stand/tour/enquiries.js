export function enquiries(key) {
  const dialog=document.getElementById('apply')
  const form=dialog.querySelector('form')
  const submit=form.querySelector('[type=submit]')
  const receipt=document.getElementById('receipt')
  const retry=document.getElementById('retry')
  const offers={
    schools:{title:'Founding Schools',copy:'Request details of paid school early access from February 2027. There’s no commitment to buy.',action:'Register school interest'},
    safe:{title:'Free SafeLab pilot',copy:'For colleges and training providers. Apply to help test vocational lab training funded by Ufi VocTech Trust.',action:'Apply for the free pilot'}
  }
  let active,waiting=false
  for(const button of document.querySelectorAll('[data-apply]')){
    button.onclick=()=>{
      if(waiting){dialog.showModal();return}
      const id=button.dataset.apply
      if(active!==id)form.reset()
      active=id
      dialog.classList.toggle('pilot',id==='safe')
      document.getElementById('title').textContent=offers[id].title
      document.getElementById('intro').textContent=offers[id].copy
      submit.textContent=offers[id].action
      document.getElementById('numbers').hidden=id!=='schools'
      document.getElementById('course').hidden=id!=='safe'
      form.hidden=false
      retry.hidden=true
      receipt.textContent=''
      retry.href='mailto:inquiries@whimsylabs.ai?subject='+encodeURIComponent('Bett SM72 · '+offers[id].title)
      dialog.showModal()
    }
  }
  form.onsubmit=async e=>{
    e.preventDefault()
    if(waiting||form.elements.botcheck.checked)return
    const val=field=>form.elements[field].value.trim()
    if(!val('name')||!val('school')){receipt.textContent='Please enter a name and organisation.';return}
    const offer=offers[active]
    const subject='Bett SM72 · '+offer.title
    const message=offer.action+' — '+(active==='safe'?'Training area: '+(val('training')||'unspecified'):'Pupils: '+(val('pupils')||'unspecified'))
    waiting=submit.disabled=true
    receipt.textContent='Sending…'
    try{
      const result=await fetch('https://api.web3forms.com/submit',{
        method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},
        body:JSON.stringify({access_key:key,name:val('name'),school:val('school'),email:val('email'),
          subject,message,programme:active,source:'bett_sm72',botcheck:''}),
        signal:AbortSignal.timeout(15000),referrerPolicy:'no-referrer'
      })
      if(!result.ok||(await result.json()).success!==true)throw new Error()
      form.hidden=retry.hidden=true
      form.reset()
      receipt.textContent='Thank you. Your '+offer.title+' enquiry has been sent.'
    }catch{
      receipt.textContent='We couldn’t confirm delivery. Please try again or email us.'
    }finally{
      waiting=submit.disabled=false
    }
  }
}
