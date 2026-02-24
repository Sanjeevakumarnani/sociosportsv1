import { toast } from 'react-hot-toast';
import sportsProfilesData from '../data/sportsProfiles.json';
import eventsData from '../data/events.json';
import jobsData from '../data/jobs.json';
import postsData from '../data/posts.json';
import teamData from '../data/team.json';
import contentData from '../data/content.json';

export const API_URL = (import.meta as any).env.VITE_API_URL || 'http://localhost:5000/api';

export const api = {
    // Auth
    login: async (credentials: any) => {
        // Mock login
        return { user: { id: '1', name: 'Static User', role: 'ATHLETE' }, token: 'mock-token' };
    },

    register: async (userData: any) => {
        // Mock registration
        return { user: { id: '1', ...userData }, token: 'mock-token' };
    },

    googleAuth: async (data: any) => {
        return { user: { id: '1', name: 'Google User' }, token: 'mock-token' };
    },

    // OTP
    otp: {
        send: async (email: string, purpose: string) => {
            return { success: true, message: 'OTP sent (Mock)' };
        },
        sendPhone: async (phone: string, purpose: string) => {
            return { success: true, message: 'OTP sent to phone (Mock)' };
        },
        verify: async (identifier: string, otp: string, purpose: string, type: 'email' | 'phone' = 'email') => {
            return { success: true };
        }
    },

    // Registration Extras
    uploadProfile: async (file: File) => {
        const formData = new FormData();
        formData.append('image', file);
        const response = await fetch(`${API_URL}/upload/public`, {
            method: 'POST',
            body: formData,
        });
        if (!response.ok) throw new Error('Upload failed');
        return response.json();
    },

    finishRegistration: async (data: any) => {
        const response = await fetch(`${API_URL}/inquiries/registration-complete`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data),
        });
        if (!response.ok) throw new Error('Final registration step failed');
        return response.json();
    },

    // Users
    getUsers: async (token: string) => {
        const response = await fetch(`${API_URL}/users`, {
            headers: { 'Authorization': `Bearer ${token}` }
        });
        if (!response.ok) throw new Error('Failed to fetch users');
        return response.json();
    },

    updateUser: async (id: string, data: any, token: string) => {
        const response = await fetch(`${API_URL}/users/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify(data),
        });
        if (!response.ok) throw new Error('Failed to update user');
        return response.json();
    },

    deleteUser: async (id: string, token: string) => {
        const response = await fetch(`${API_URL}/users/${id}`, {
            method: 'DELETE',
            headers: { 'Authorization': `Bearer ${token}` }
        });
        if (!response.ok) throw new Error('Failed to delete user');
        return response.json();
    },

    // Events
    getEvents: async () => {
        return eventsData;
    },

    createEvent: async (eventData: any, token: string) => {
        const response = await fetch(`${API_URL}/events`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify(eventData),
        });
        if (!response.ok) {
            const error = await response.json().catch(() => ({ error: 'Failed to create event' }));
            throw new Error(error.error || 'Failed to create event');
        }
        return response.json();
    },

    updateEvent: async (id: string, eventData: any, token: string) => {
        const response = await fetch(`${API_URL}/events/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify(eventData),
        });
        if (!response.ok) {
            const error = await response.json().catch(() => ({ error: 'Failed to update event' }));
            throw new Error(error.error || 'Failed to update event');
        }
        return response.json();
    },

    deleteEvent: async (id: string, token: string) => {
        const response = await fetch(`${API_URL}/events/${id}`, {
            method: 'DELETE',
            headers: { 'Authorization': `Bearer ${token}` }
        });
        if (!response.ok) {
            const error = await response.json().catch(() => ({ error: 'Failed to delete event' }));
            throw new Error(error.error || 'Failed to delete event');
        }
        return response.json();
    },

    // Bookings
    getBookings: async (token: string) => {
        const response = await fetch(`${API_URL}/bookings`, {
            headers: { 'Authorization': `Bearer ${token}` }
        });
        if (!response.ok) throw new Error('Failed to fetch bookings');
        return response.json();
    },

    createBooking: async (bookingData: any, token?: string) => {
        const headers: any = {
            'Content-Type': 'application/json',
        };
        if (token) {
            headers['Authorization'] = `Bearer ${token}`;
        }

        const response = await fetch(`${API_URL}/bookings`, {
            method: 'POST',
            headers,
            body: JSON.stringify(bookingData),
        });
        if (!response.ok) throw new Error('Failed to create booking');
        return response.json();
    },

    updateBookingStatus: async (id: string, status: string, token: string) => {
        const response = await fetch(`${API_URL}/bookings/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({ status }),
        });
        if (!response.ok) throw new Error('Failed to update booking');
        return response.json();
    },

    // Content (CMS)
    cms: {
        get: async (slug: string) => {
            return (contentData as any)[slug] || null;
        },
        update: async (slug: string, data: any, token: string) => {
            const response = await fetch(`${API_URL}/content/${slug}`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify(data)
            });
            if (!response.ok) throw new Error('Failed to update content');
            return response.json();
        }
    },

    // Posts
    getPosts: async (token?: string) => {
        return postsData;
    },

    getPost: async (id: string) => {
        return postsData.find(p => p.id === id) || null;
    },

    createPost: async (postData: any, token: string) => {
        const response = await fetch(`${API_URL}/posts`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify(postData),
        });
        if (!response.ok) throw new Error('Failed to create post');
        return response.json();
    },

    updatePost: async (id: string, postData: any, token: string) => {
        const response = await fetch(`${API_URL}/posts/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify(postData),
        });
        if (!response.ok) throw new Error('Failed to update post');
        return response.json();
    },

    deletePost: async (id: string, token: string) => {
        const response = await fetch(`${API_URL}/posts/${id}`, {
            method: 'DELETE',
            headers: { 'Authorization': `Bearer ${token}` }
        });
        if (!response.ok) throw new Error('Failed to delete post');
        return response.json();
    },

    // Team
    getTeam: async () => {
        return teamData;
    },

    createTeamMember: async (data: any, token: string) => {
        const response = await fetch(`${API_URL}/team`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify(data),
        });
        if (!response.ok) throw new Error('Failed to create team member');
        return response.json();
    },

    updateTeamMember: async (id: string, data: any, token: string) => {
        const response = await fetch(`${API_URL}/team/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify(data),
        });
        if (!response.ok) throw new Error('Failed to update team member');
        return response.json();
    },

    deleteTeamMember: async (id: string, token: string) => {
        const response = await fetch(`${API_URL}/team/${id}`, {
            method: 'DELETE',
            headers: { 'Authorization': `Bearer ${token}` }
        });
        if (!response.ok) throw new Error('Failed to delete team member');
        return response.json();
    },

    // Content (Alternative accessors)
    getContent: async (slug: string) => {
        const response = await fetch(`${API_URL}/content/${slug}`);
        if (!response.ok) return null;
        return response.json();
    },

    updateContent: async (slug: string, data: any, token: string) => {
        const response = await fetch(`${API_URL}/content/${slug}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify(data),
        });
        if (!response.ok) throw new Error('Failed to update content');
        return response.json();
    },

    // Analytics
    getAnalytics: async (token: string) => {
        const response = await fetch(`${API_URL}/analytics/stats`, {
            headers: { 'Authorization': `Bearer ${token}` }
        });
        if (!response.ok) throw new Error('Failed to fetch analytics');
        return response.json();
    },

    getRecentUsers: async (token: string, limit: number = 5) => {
        const response = await fetch(`${API_URL}/analytics/recent-users?limit=${limit}`, {
            headers: { 'Authorization': `Bearer ${token}` }
        });
        if (!response.ok) throw new Error('Failed to fetch recent users');
        return response.json();
    },

    getRevenueChart: async (token: string, days: number = 30) => {
        const response = await fetch(`${API_URL}/analytics/revenue-chart?days=${days}`, {
            headers: { 'Authorization': `Bearer ${token}` }
        });
        if (!response.ok) throw new Error('Failed to fetch revenue chart');
        return response.json();
    },

    getDetailedStats: async (token: string) => {
        const response = await fetch(`${API_URL}/analytics/detailed`, {
            headers: { 'Authorization': `Bearer ${token}` }
        });
        if (!response.ok) throw new Error('Failed to fetch detailed stats');
        return response.json();
    },

    getBookingStats: async (token: string) => {
        const response = await fetch(`${API_URL}/analytics/booking-stats`, {
            headers: { 'Authorization': `Bearer ${token}` }
        });
        if (!response.ok) throw new Error('Failed to fetch booking stats');
        return response.json();
    },

    // Jobs
    getJobs: async () => {
        return jobsData;
    },

    getAllJobsAdmin: async (token: string) => {
        const response = await fetch(`${API_URL}/jobs/admin/all`, {
            headers: { 'Authorization': `Bearer ${token}` }
        });
        if (!response.ok) throw new Error('Failed to fetch jobs');
        return response.json();
    },

    createJob: async (jobData: any, token: string) => {
        const response = await fetch(`${API_URL}/jobs`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify(jobData),
        });
        if (!response.ok) throw new Error('Failed to create job');
        return response.json();
    },

    updateJob: async (id: string, jobData: any, token: string) => {
        const response = await fetch(`${API_URL}/jobs/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify(jobData),
        });
        if (!response.ok) throw new Error('Failed to update job');
        return response.json();
    },

    deleteJob: async (id: string, token: string) => {
        const response = await fetch(`${API_URL}/jobs/${id}`, {
            method: 'DELETE',
            headers: { 'Authorization': `Bearer ${token}` }
        });
        if (!response.ok) throw new Error('Failed to delete job');
        return response.json();
    },

    // Vendors
    getVendors: async (category?: string) => {
        const url = category ? `${API_URL}/vendors?category=${category}` : `${API_URL}/vendors`;
        const response = await fetch(url);
        if (!response.ok) throw new Error('Failed to fetch vendors');
        return response.json();
    },

    createVendor: async (vendorData: any, token: string) => {
        const response = await fetch(`${API_URL}/vendors`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify(vendorData),
        });
        if (!response.ok) throw new Error('Failed to create vendor');
        return response.json();
    },

    updateVendor: async (id: string, vendorData: any, token: string) => {
        const response = await fetch(`${API_URL}/vendors/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify(vendorData),
        });
        if (!response.ok) throw new Error('Failed to update vendor');
        return response.json();
    },

    deleteVendor: async (id: string, token: string) => {
        const response = await fetch(`${API_URL}/vendors/${id}`, {
            method: 'DELETE',
            headers: { 'Authorization': `Bearer ${token}` }
        });
        if (!response.ok) throw new Error('Failed to delete vendor');
        return response.json();
    },

    // Athletes
    getAthletes: async (sport?: string, level?: string) => {
        let url = `${API_URL}/athletes`;
        const params = new URLSearchParams();
        if (sport) params.append('sport', sport);
        if (level) params.append('level', level);
        if (params.toString()) url += `?${params.toString()}`;

        const response = await fetch(url);
        if (!response.ok) throw new Error('Failed to fetch athletes');
        return response.json();
    },

    verifyAthlete: async (id: string, isVerified: boolean, token: string) => {
        const response = await fetch(`${API_URL}/athletes/${id}/verify`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({ isVerified }),
        });
        if (!response.ok) throw new Error('Failed to verify athlete');
        return response.json();
    },

    // Trainers
    getTrainers: async (specialization?: string) => {
        const url = specialization
            ? `${API_URL}/trainers?specialization=${specialization}`
            : `${API_URL}/trainers`;
        const response = await fetch(url);
        if (!response.ok) throw new Error('Failed to fetch trainers');
        return response.json();
    },

    verifyTrainer: async (id: string, isVerified: boolean, token: string) => {
        const response = await fetch(`${API_URL}/trainers/${id}/verify`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({ isVerified }),
        });
        if (!response.ok) throw new Error('Failed to verify trainer');
        return response.json();
    },

    // Inquiries
    getInquiries: async (token: string) => {
        const response = await fetch(`${API_URL}/inquiries`, {
            headers: { 'Authorization': `Bearer ${token}` }
        });
        if (!response.ok) throw new Error('Failed to fetch inquiries');
        return response.json();
    },

    createInquiry: async (inquiryData: any) => {
        const response = await fetch(`${API_URL}/inquiries`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(inquiryData),
        });
        if (!response.ok) throw new Error('Failed to submit inquiry');
        return response.json();
    },

    updateInquiryStatus: async (id: string, status: string, token: string) => {
        const response = await fetch(`${API_URL}/inquiries/${id}/status`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({ status }),
        });
        if (!response.ok) throw new Error('Failed to update inquiry status');
        return response.json();
    },

    deleteInquiry: async (id: string, token: string) => {
        const response = await fetch(`${API_URL}/inquiries/${id}`, {
            method: 'DELETE',
            headers: { 'Authorization': `Bearer ${token}` }
        });
        if (!response.ok) throw new Error('Failed to delete inquiry');
        return response.json();
    },

    // Institutions
    getInstitutions: async (filters?: { type?: string; city?: string; state?: string; verified?: boolean; search?: string }) => {
        let url = `${API_URL}/institutions`;
        if (filters) {
            const params = new URLSearchParams();
            if (filters.type) params.append('type', filters.type);
            if (filters.city) params.append('city', filters.city);
            if (filters.state) params.append('state', filters.state);
            if (filters.verified !== undefined) params.append('verified', filters.verified.toString());
            if (filters.search) params.append('search', filters.search);
            if (params.toString()) url += `?${params.toString()}`;
        }
        const response = await fetch(url);
        if (!response.ok) throw new Error('Failed to fetch institutions');
        return response.json();
    },

    getInstitution: async (id: string) => {
        const response = await fetch(`${API_URL}/institutions/${id}`);
        if (!response.ok) throw new Error('Failed to fetch institution');
        return response.json();
    },

    createInstitution: async (institutionData: any) => {
        const response = await fetch(`${API_URL}/institutions`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(institutionData),
        });
        if (!response.ok) throw new Error('Failed to register institution');
        return response.json();
    },

    // Communities
    getCommunities: async (filters?: { type?: string; city?: string; sport?: string }) => {
        let url = `${API_URL}/communities`;
        if (filters) {
            const params = new URLSearchParams();
            if (filters.type) params.append('type', filters.type);
            if (filters.city) params.append('city', filters.city);
            if (filters.sport) params.append('sport', filters.sport);
            if (params.toString()) url += `?${params.toString()}`;
        }
        const response = await fetch(url);
        if (!response.ok) throw new Error('Failed to fetch communities');
        return response.json();
    },

    createCommunity: async (communityData: any) => {
        const response = await fetch(`${API_URL}/communities`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(communityData),
        });
        if (!response.ok) {
            const error = await response.json().catch(() => ({ message: 'Failed to register community' }));
            throw new Error(error.message || 'Failed to register community');
        }
        return response.json();
    },

    updateInstitution: async (id: string, institutionData: any, token: string) => {
        const response = await fetch(`${API_URL}/institutions/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify(institutionData),
        });
        if (!response.ok) throw new Error('Failed to update institution');
        return response.json();
    },

    verifyInstitution: async (id: string, isVerified: boolean, token: string) => {
        const response = await fetch(`${API_URL}/institutions/${id}/verify`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({ isVerified }),
        });
        if (!response.ok) throw new Error('Failed to verify institution');
        return response.json();
    },

    deleteInstitution: async (id: string, token: string) => {
        const response = await fetch(`${API_URL}/institutions/${id}`, {
            method: 'DELETE',
            headers: { 'Authorization': `Bearer ${token}` }
        });
        if (!response.ok) throw new Error('Failed to delete institution');
        return response.json();
    },

    getInstitutionStats: async (token: string) => {
        const response = await fetch(`${API_URL}/institutions/stats/overview`, {
            headers: { 'Authorization': `Bearer ${token}` }
        });
        if (!response.ok) throw new Error('Failed to fetch institution statistics');
        return response.json();
    },

    // Sports Profiles (Public Search)
    sportsProfiles: {
        create: async (profileData: any) => {
            // Mock successful creation
            return { ...profileData, id: Math.random().toString(36).substr(2, 9) };
        },
        search: async (query: string) => {
            if (!query || query.trim() === '') {
                return sportsProfilesData.slice(0, 20);
            }
            const searchTerm = query.toLowerCase().trim();
            return sportsProfilesData.filter(p =>
                p.sportsId.toLowerCase().includes(searchTerm) ||
                p.name.toLowerCase().includes(searchTerm)
            );
        },
        getById: async (id: string) => {
            const profile = sportsProfilesData.find(p => p.id === id);
            if (!profile) throw new Error('Failed to fetch profile');
            return profile;
        }
    },

    // Employer Verification
    employerVerification: {
        submit: async (data: any, token: string) => {
            const headers: any = { 'Content-Type': 'application/json' };
            if (token && token !== 'null' && token !== 'undefined') {
                headers['Authorization'] = `Bearer ${token}`;
            }

            const response = await fetch(`${API_URL}/employer-verification/submit`, {
                method: 'POST',
                headers,
                body: JSON.stringify(data),
            });
            if (!response.ok) {
                const error = await response.json().catch(() => ({ message: 'Failed to submit verification' }));
                throw new Error(error.message || error.error || 'Failed to submit verification');
            }
            return response.json();
        },

        getStatus: async (token: string) => {
            const headers: any = {};
            if (token && token !== 'null' && token !== 'undefined') {
                headers['Authorization'] = `Bearer ${token}`;
            }
            const response = await fetch(`${API_URL}/employer-verification/status`, {
                headers
            });
            if (!response.ok) throw new Error('Failed to get status');
            return response.json();
        },

        trackByToken: async (verificationToken: string) => {
            const response = await fetch(
                `${API_URL}/employer-verification/track/${verificationToken}`
            );
            if (!response.ok) {
                const error = await response.json().catch(() => ({ error: 'Invalid token' }));
                throw new Error(error.error || 'Invalid token');
            }
            return response.json();
        },

        // Admin endpoints
        admin: {
            getAll: async (token: string, status?: string, page: number = 1, limit: number = 20) => {
                let url = `${API_URL}/employer-verification/admin/all?page=${page}&limit=${limit}`;
                if (status) url += `&status=${status}`;
                const headers: any = {};
                if (token && token !== 'null' && token !== 'undefined') {
                    headers['Authorization'] = `Bearer ${token}`;
                }
                const response = await fetch(url, {
                    headers
                });
                if (!response.ok) throw new Error('Failed to fetch verifications');
                return response.json();
            },

            getById: async (id: string, token: string) => {
                const headers: any = {};
                if (token && token !== 'null' && token !== 'undefined') {
                    headers['Authorization'] = `Bearer ${token}`;
                }
                const response = await fetch(`${API_URL}/employer-verification/admin/${id}`, {
                    headers
                });
                if (!response.ok) throw new Error('Failed to fetch verification');
                return response.json();
            },

            approve: async (id: string, token: string) => {
                const headers: any = {};
                if (token && token !== 'null' && token !== 'undefined') {
                    headers['Authorization'] = `Bearer ${token}`;
                }
                const response = await fetch(
                    `${API_URL}/employer-verification/admin/${id}/approve`,
                    { method: 'PUT', headers }
                );
                if (!response.ok) throw new Error('Failed to approve');
                return response.json();
            },

            reject: async (id: string, remarks: string, token: string) => {
                const headers: any = { 'Content-Type': 'application/json' };
                if (token && token !== 'null' && token !== 'undefined') {
                    headers['Authorization'] = `Bearer ${token}`;
                }
                const response = await fetch(
                    `${API_URL}/employer-verification/admin/${id}/reject`,
                    {
                        method: 'PUT',
                        headers,
                        body: JSON.stringify({ remarks })
                    }
                );
                if (!response.ok) throw new Error('Failed to reject');
                return response.json();
            },

            setUnderReview: async (id: string, token: string) => {
                const headers: any = {};
                if (token && token !== 'null' && token !== 'undefined') {
                    headers['Authorization'] = `Bearer ${token}`;
                }
                const response = await fetch(
                    `${API_URL}/employer-verification/admin/${id}/review`,
                    { method: 'PUT', headers }
                );
                if (!response.ok) throw new Error('Failed to update status');
                return response.json();
            }
        }
    }
};
