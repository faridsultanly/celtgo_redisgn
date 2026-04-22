import React, { Component } from 'react';
import { connect } from 'react-redux';
import { insertNewItem } from '../actions/AdminAction';
import Header from '../components/layouts/Header';

class StudentRegistration extends Component {
  constructor(props) {
    super(props);
    
    this.state = {
      first_name: '',
      last_name: '',
      email: '',
      password: '',
      phone_number: '',
      errors: {},
      isSubmitting: false,
      successMessage: ''
    };
  }
  
  // Arrow function istifadə etdiyimiz üçün bind etməyə ehtiyac qalmır
  handleChange = (e) => {
    const { name, value } = e.target;
    this.setState({
      [name]: value,
      errors: {
        ...this.state.errors,
        [name]: '',
        submit: '' // Ümumi xətanı da təmizləyirik
      },
      successMessage: ''
    });
  }
  
  handleReset = () => {
    this.setState({
      first_name: '',
      last_name: '',
      email: '',
      password: '',
      phone_number: '',
      errors: {},
      successMessage: '',
      isSubmitting: false
    });
  }

  validateForm = () => {
    const { first_name, last_name, email, password, phone_number } = this.state;
    const errors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    if (!first_name.trim()) errors.first_name = 'Ad tələb olunur';
    if (!last_name.trim()) errors.last_name = 'Soyad tələb olunur';
    
    if (!email.trim()) {
      errors.email = 'Email tələb olunur';
    } else if (!emailRegex.test(email)) {
      errors.email = 'Düzgün email formatı daxil edin';
    }
    
    if (!password) {
      errors.password = 'Şifrə tələb olunur';
    } else if (password.length < 6) {
      errors.password = 'Şifrə ən azı 6 simvol olmalıdır';
    }
    
    if (!phone_number.trim()) {
      errors.phone_number = 'Telefon nömrəsi tələb olunur';
    }
    
    return errors;
  }
  
  handleSubmit = (e) => {
    e.preventDefault();

    const errors = this.validateForm();
    if (Object.keys(errors).length > 0) {
      this.setState({ errors });
      return;
    }

    this.setState({ isSubmitting: true });

    // API üçün data hazırlığı
    const postData = {
      first_name: this.state.first_name,
      last_name: this.state.last_name,
      email: this.state.email,
      password: this.state.password,
      phone_number: this.state.phone_number
    };

    // Action-a datanı göndəririk
    this.props.insertNewItem('register-public-user', postData)
      .then(() => {
        this.setState({
          successMessage: 'Tələbə uğurla qeydiyyata alındı!',
          isSubmitting: false
        });
        this.handleReset(); // Formu təmizlə
        
        setTimeout(() => this.setState({ successMessage: '' }), 5000);
      })
      .catch(err => {
        this.setState({
          isSubmitting: false,
          errors: {
            submit: 'Qeydiyyat zamanı xəta baş verdi. Yenidən cəhd edin.'
          }
        });
      });
  };
  
  render() {
    const { first_name, last_name, email, password, phone_number, errors, isSubmitting, successMessage } = this.state;
    
    return (
      <div className='flex w-full '>
        <Header />
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 pt-10 pb-8 px-4 w-full" >
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-3">Tələbə Qeydiyyat Formu</h1>
            <p className="text-gray-600">Yeni tələbə sistemə əlavə etmək üçün formu doldurun.</p>
          </div>
          
          <div className="flex flex-col lg:flex-row gap-8">
            <div className="lg:w-2/3">
              <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8">
                {/* Success & Error Messages */}
                {successMessage && (
                  <div className="mb-6 p-4 bg-green-100 border-l-4 border-green-500 text-green-700 rounded">
                    {successMessage}
                  </div>
                )}
                {errors.submit && (
                  <div className="mb-6 p-4 bg-red-100 border-l-4 border-red-500 text-red-700 rounded">
                    {errors.submit}
                  </div>
                )}
                
                <form onSubmit={this.handleSubmit} noValidate>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                    {/* First Name */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Ad</label>
                      <input
                        type="text"
                        name="first_name"
                        value={first_name}
                        onChange={this.handleChange}
                        className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-all ${errors.first_name ? 'border-red-500' : 'border-gray-300'}`}
                        placeholder="Əli"
                      />
                      {errors.first_name && <span className="text-red-500 text-xs mt-1">{errors.first_name}</span>}
                    </div>
                    
                    {/* Last Name */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Soyad</label>
                      <input
                        type="text"
                        name="last_name"
                        value={last_name}
                        onChange={this.handleChange}
                        className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-all ${errors.last_name ? 'border-red-500' : 'border-gray-300'}`}
                        placeholder="Əliyev"
                      />
                      {errors.last_name && <span className="text-red-500 text-xs mt-1">{errors.last_name}</span>}
                    </div>

                    {/* Email */}
                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                      <input
                        type="email"
                        name="email"
                        value={email}
                        onChange={this.handleChange}
                        className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-all ${errors.email ? 'border-red-500' : 'border-gray-300'}`}
                        placeholder="ali@example.com"
                      />
                      {errors.email && <span className="text-red-500 text-xs mt-1">{errors.email}</span>}
                    </div>

                    {/* Password */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Şifrə</label>
                      <input
                        type="password"
                        name="password"
                        value={password}
                        onChange={this.handleChange}
                        className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-all ${errors.password ? 'border-red-500' : 'border-gray-300'}`}
                        placeholder="******"
                      />
                      {errors.password && <span className="text-red-500 text-xs mt-1">{errors.password}</span>}
                    </div>

                    {/* Phone Number */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Telefon</label>
                      <input
                        type="tel"
                        name="phone_number"
                        value={phone_number}
                        onChange={this.handleChange}
                        className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-all ${errors.phone_number ? 'border-red-500' : 'border-gray-300'}`}
                        placeholder="+994"
                      />
                      {errors.phone_number && <span className="text-red-500 text-xs mt-1">{errors.phone_number}</span>}
                    </div>
                  </div>
                  
                  <div className="flex flex-col sm:flex-row gap-4">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="flex-1 bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 disabled:bg-blue-300 transition-all shadow-md"
                    >
                      {isSubmitting ? 'Gözləyin...' : 'Qeydiyyatı Tamamla'}
                    </button>
                    <button
                      type="button"
                      onClick={this.handleReset}
                      className="px-6 py-3 bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200 transition-all"
                    >
                      Təmizlə
                    </button>
                  </div>
                </form>
              </div>
            </div>
            
            {/* Önizləmə Paneli */}
            <div className="lg:w-1/3">
              <div className="bg-indigo-600 rounded-2xl shadow-xl p-6 text-white sticky top-10">
                <h2 className="text-xl font-bold mb-6 border-b border-indigo-400 pb-2">Canlı Önizləmə</h2>
                <div className="space-y-4">
                  <div>
                    <p className="text-indigo-200 text-xs uppercase tracking-wider">Ad Soyad</p>
                    <p className="text-lg font-medium">{first_name || last_name ? `${first_name} ${last_name}` : '—'}</p>
                  </div>
                  <div>
                    <p className="text-indigo-200 text-xs uppercase tracking-wider">Email</p>
                    <p className="text-lg font-medium break-all">{email || '—'}</p>
                  </div>
                  <div>
                    <p className="text-indigo-200 text-xs uppercase tracking-wider">Telefon</p>
                    <p className="text-lg font-medium">{phone_number || '—'}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      </div>
      
    );
  }
}

const mapDispatchToProps = { insertNewItem };

export default connect(null, mapDispatchToProps)(StudentRegistration);