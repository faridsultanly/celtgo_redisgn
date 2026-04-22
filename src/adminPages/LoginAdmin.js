import React, { Component } from 'react'
import Input from '../components/layouts/Input'
import { mixinAlert } from '../services/SweetAlerts'
import { withHooks } from '../services/withHooks'
import { connect } from 'react-redux';
import Button from '../components/layouts/Button'
import { loginAdminAction } from '../actions/AdminAction';

export class LoginAdmin extends Component {

  loginBtn(data){
    if(data?.email != '' && data?.password != ''){
      this.props.loginAdminAction(data)
      .then(resp=>{
        if(resp == 'success'){
          this.props.navigate('/')
        }else{
          mixinAlert('error', 'Invalid Incredentials')
        }
      })
    }else{
      mixinAlert('error', 'Please, fill the all fields')
    }
  }

  render() {
    const {login} = this.props;
    return (
      <div className='flex items-center justify-center h-screen'>
        <div className='bg-sky-600 p-3 rounded-xl w-1/5'>
            <h1 className='text-center text-white text-2xl'>Login</h1>
            <div className='flex flex-col gap-3'>
                <Input type="email" name="login.email" title="Email" className="rounded-xl p-1" labelClass={'text-white text-sm'}  value={login?.email} />
                <Input type="password" name="login.password" title={'Password'} className="rounded-xl p-1" labelClass={'text-white text-sm'} value={login?.password} />
            </div>
           <div className='mt-5 flex justify-center'>
                <Button onClick={this.loginBtn.bind(this, login)} className={`bg-white p-1 text-sm rounded-lg text-black cursor-pointer`} title="Login" />
           </div>
        </div>
      </div>
    )
  }
}
const mapStateToProps = (state)=>({
  login: state.Data.login
});
const mapDispatchToProps = {loginAdminAction}
export default connect(mapStateToProps, mapDispatchToProps)(withHooks(LoginAdmin))
